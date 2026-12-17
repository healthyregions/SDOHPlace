import React from "react";
import styled from "@emotion/styled";
import { List as MuiList, ListItem as MuiListItem } from "@mui/material";
import BasicPageMeta from "@/components/meta/BasicPageMeta";
import NavBar from "@/components/NavBar";
import TopLines from "@/components/TopLines";
import Footer from "@/components/homepage/footer";
import SideMenu, { SideMenuItem } from "@/components/SideMenu";
import FullWidthImage, { FullWidthImageProps } from "@/components/FullWidthImage";

export const Paragraph = styled.div`
  a { color: #7E1CC4; text-decoration: none }
  strong { font-weight: 700; }
`;
export const NumberedList = styled.ol`
  list-style: decimal;
`;
export const List = styled(MuiList)`
  list-style: disc;
`;
export const SubList = styled(List)`
  list-style: circle;
`;
export const ListItem = styled(MuiListItem)`
  display: list-item;
  width: auto;
  margin-left: 2rem;
  padding-left: 0;
  strong { font-weight: 700 }
  ::marker { color: #FF9C77; }
`;

type PageSectionProps = {
  item: SideMenuItem;
  sub?: boolean;
  children: React.ReactNode;
};

export function PageSection({ item, sub, children }: PageSectionProps) {
  const Heading = sub ? "h4" : "h3";
  return (
    <section id={item.id} className="page-section">
      <Heading>{item.title}</Heading>
      {children}
    </section>
  );
}

type Props = {
  title: string;
  image?: FullWidthImageProps;
  menu?: SideMenuItem[];
  children: React.ReactNode;
};

export default function CallPage({ title, image, menu, children }: Props) {
  return (
    <>
      <BasicPageMeta title={title} image={image?.src} />
      <NavBar />
      <TopLines />
      <div className="flex flex-col pt-12">
        <div className="self-center flex w-full max-w-[1068px] flex-col px-5 max-md:max-w-full mt-[100px]">
          <h1 className="font-fredoka" style={{fontSize:'3.5rem', lineHeight:'5.25rem'}}>{title}</h1>
          {image && <FullWidthImage {...image} className="my-4" />}
          <div className="self-center w-full mt-10 max-md:max-w-full max-md:mt-10">
            <div className="gap-16 flex max-md:flex-col max-md:items-stretch max-md:gap-0">
              {menu && (
                <aside className="side-menu-column">
                  <SideMenu items={menu} />
                </aside>
              )}
              <div className={`flex flex-col items-stretch ${menu ? "flex-1 min-w-0" : "w-[92%]"} max-md:w-full max-md:ml-0`}>
                <div className="text-stone-900 text-xl break-words max-md:max-w-full max-md:mt-10 mb-16">
                  {children}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
