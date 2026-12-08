import * as React from "react";
import type { GetStaticProps, NextPage } from "next";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import BasicPageMeta from "@/components/meta/BasicPageMeta";
import NavBar from "@/components/NavBar";
import TopLines from "@/components/TopLines";
import Footer from "@/components/homepage/footer";
import PageBanner from "@/components/PageBanner";
import AccordionCard from "@/components/AccordionCard";
import Markdown from "@/components/Markdown";
import { serializeMarkdown } from "@/lib/markdown";
import content from "../../../meta/data_discovery_about.json";

type Criterion = {
  title: string;
  body: MDXRemoteSerializeResult;
};

type DataDiscoveryAboutProps = {
  title: string;
  intro: MDXRemoteSerializeResult;
  criteria: Criterion[];
};

export const getStaticProps: GetStaticProps<
  DataDiscoveryAboutProps
> = async () => ({
  props: {
    title: content.title,
    intro: await serializeMarkdown(content.intro),
    criteria: await Promise.all(
      content.criteria.map(async ({ title, body }) => ({
        title,
        body: await serializeMarkdown(body),
      }))
    ),
  },
});

const DataDiscoveryAbout: NextPage<DataDiscoveryAboutProps> = ({
  title,
  intro,
  criteria,
}) => {
  return (
    <>
      <BasicPageMeta
        title={title}
        description="Learn about the SDOH & Place Data Discovery App and how datasets are selected for indexing."
      />
      <NavBar />
      <TopLines />
      <main className="pt-24 min-[940px]:pt-32">
        <PageBanner
          title={title}
          iconSrc="/icons/data_discovery_icon.png"
          iconAlt="Data Discovery logo"
        />
        <div className="px-5 pb-[8rem] pt-12">
          <div className="mx-auto max-w-[1068px]">
            <Markdown
              source={intro}
              className="flex flex-col gap-6 text-l leading-8 text-almostblack"
            />
            <div className="mt-12 flex flex-col gap-3">
              {criteria.map((criterion, index) => (
                <AccordionCard
                  key={criterion.title}
                  title={criterion.title}
                  defaultOpen={index === 0}
                >
                  <Markdown
                    source={criterion.body}
                    className="flex flex-col gap-4"
                  />
                </AccordionCard>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default DataDiscoveryAbout;
