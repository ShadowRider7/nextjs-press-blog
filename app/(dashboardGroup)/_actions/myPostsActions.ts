/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

type postState = {
  success: boolean;
  statusCode: number;
  message: string;
  data: Record<string, any>;
};
export const createPost = async (prevState: postState, formData: FormData) => {
  // console.log({
  //   title: formData.get("title"),
  //   content: formData.get("content"),
  //   thumbnail: formData.get("thumbnail"),
  //   tags: (formData.get("tags") as string).split(", "),
  //   isPremium: formData.get("isPremium") === "on",
  // });
  const cookieStore = cookies();

  const accessToken = (await cookieStore).get("accessToken")?.value;
  if (!accessToken) {
    return {
      success: false,
      message: "User not logged in!",
    };
  }

  const payload = {
    title: formData.get("title"),
    content: formData.get("content"),
    thumbnail: formData.get("thumbnail"),
    tags: (formData.get("tags") as string).split(", "),
    isPremium: formData.get("isPremium") === "on",
  };

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts`, {
    method: "POST",
    headers: {
      cookie: `accessToken=${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await res.json();
  if (result.success) {
    revalidateTag("my-posts", {
      expire: 0,
    });
  } else if (result.success && result.data.isPremium) {
    revalidateTag("premium-posts", {
      expire: 0,
    });
  } else {
    revalidateTag("public-posts", {
      expire: 0,
    });
  }

  return result;
};

export const updatePost = async (
  postId: string,
  prevState: postState,
  formData: FormData,
) => {
  console.log({
    postId,
    title: formData.get("title"),
    content: formData.get("content"),
    thumbnail: formData.get("thumbnail"),
    tags: (formData.get("tags") as string).split(", "),
    isPremium: formData.get("isPremium") === "on",
  });
  const cookieStore = cookies();

  const accessToken = (await cookieStore).get("accessToken")?.value;
  if (!accessToken) {
    return {
      success: false,
      message: "User not logged in!",
    };
  }

  const payload = {
    title: formData.get("title") ?? "",
    content: formData.get("content") ?? "",
    thumbnail: formData.get("thumbnail") ?? "",
    tags: (formData.get("tags") as string).split(", ") ?? "",
    isPremium: formData.get("isPremium") === "on",
  };

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/posts/${postId}`,
    {
      method: "PATCH",
      headers: {
        cookie: `accessToken=${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  const result = await res.json();
  if (result.success) {
    revalidateTag("my-posts", {
      expire: 0,
    });
  } else if (result.success && result.data.isPremium) {
    revalidateTag("premium-posts", {
      expire: 0,
    });
  } else {
    revalidateTag("public-posts", {
      expire: 0,
    });
  }

  return result;
};
export const getMyPosts = async () => {
  const cookieStore = cookies();

  const accessToken = (await cookieStore).get("accessToken")?.value;
  if (!accessToken) {
    return {
      success: false,
      message: "User not logged in!",
    };
  }

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/posts/my-posts`, {
    headers: {
      cookie: `accessToken=${accessToken}`,
    },
    cache: "force-cache",
    next: {
      revalidate: 60 * 60 * 24,
      tags: ["my-posts"],
    },
  });
  const result = res.json();
  return result;
};
