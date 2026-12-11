import * as React from "react";
import type { GetStaticProps, NextPage } from "next";
import type { MDXRemoteSerializeResult } from "next-mdx-remote";
import Layout from "@/components/Layout";
import BasicPageMeta from "@/components/meta/BasicPageMeta";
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
    <Layout page_header={title}>
      <BasicPageMeta
        title={title}
        description="Learn about the SDOH & Place Data Discovery App and how datasets are selected for indexing."
      />
      <div className="w-full pb-[8rem] text-xl leading-[133.333%] text-stone-900">
        <Markdown source={intro} className="flex flex-col gap-4" />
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
    </Layout>
  );
};

export default DataDiscoveryAbout;
