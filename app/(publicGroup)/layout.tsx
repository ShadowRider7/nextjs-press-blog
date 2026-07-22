import { SiteHeader } from "@/components/shared/Navbar";
import { getMe } from "@/service/getMe";

const PublicLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();
  return (
    <div>
      <SiteHeader user={user} />
      {children}
    </div>
  );
};

export default PublicLayout;
