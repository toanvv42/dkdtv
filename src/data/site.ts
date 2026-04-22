export const siteConfig = {
  title: "Dau Ky Dieu Da Toi",
  shortTitle: "DKDTV",
  description:
    "Trang chia se cac cau chuyen phep la, loi chung va video truyen cam hung bang tieng Viet.",
  locale: "vi_VN",
  mission:
    "Noi luu giu nhung cau chuyen bien doi, su chua lanh, va niem hy vong duoc ke lai bang su tinh te va chan thanh.",
  navigation: [
    { href: "/", label: "Trang chu" },
    { href: "/bai-viet", label: "Bai viet" },
    { href: "/video", label: "Video" },
    { href: "/gioi-thieu", label: "Gioi thieu" },
    { href: "/gui-cau-chuyen", label: "Gui cau chuyen" }
  ],
  contactFormUrl: "/gui-cau-chuyen",
  socialImage: "/social-cover.svg"
};

export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL.slice(0, -1)
    : import.meta.env.BASE_URL;

  if (path === "/") {
    return base || "/";
  }

  return `${base}${path}`;
}
