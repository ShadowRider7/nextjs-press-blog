import { SiteHeader } from "@/components/shared/Navbar";
import { getMe } from "@/service/getMe";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();
  return (
    <div className="">
      <SiteHeader user={user} />
      {children}
    </div>
  );
};

export default DashboardLayout;
