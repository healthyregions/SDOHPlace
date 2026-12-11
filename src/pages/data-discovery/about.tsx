import * as React from "react";
import type { NextPage } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import BasicPageMeta from "@/components/meta/BasicPageMeta";
import AccordionCard from "@/components/AccordionCard";

const PAGE_TITLE = "About Data Discovery";

const DataDiscoveryAbout: NextPage = () => {
  return (
    <Layout page_header={PAGE_TITLE}>
      <BasicPageMeta
        title={PAGE_TITLE}
        description="Learn about the SDOH & Place Data Discovery App and how datasets are selected for indexing."
      />
      <div className="w-full pb-[8rem] text-xl leading-[133.333%] text-stone-900">
        <div className="flex flex-col gap-4">
          <p>
            We aim to prioritize the integration of transparent, publicly
            accessible, and high quality datasets for indexing in the Data
            Discovery Search Tool. Our goal is to make quality measures needed
            for research, advocacy, and planning for healthy environments and
            communities as accessible as possible. Rather than load our system
            with thousands of options, we instead are building a curated list of
            top-recommended datasets for use. To ensure quality, we incorporate
            multiple factors to decide whether a dataset should be indexed in
            the Data Discovery App.
          </p>
          <p>
            The purpose of the Data Discovery Search Tool is to make finding
            quality social and structural determinants of health data easier for
            stakeholders, scholars, and community members, in the format they
            need, with details needed for using the data in practice. Thus, all
            datasets being indexed must include measures representing
            social/structural determinants of health data, across any of the
            following categories: demographics, economic stability, employment,
            education, food environment, health & healthcare, housing, natural
            environment, neighborhood & built environment, physical activity &
            lifestyle, safety, social & community context, and transportation &
            infrastructure.
          </p>
          <p>
            We currently define these categories as an adaptation of SDOH topics
            as outlined in{" "}
            <Link
              href="https://pubmed.ncbi.nlm.nih.gov/31049390/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Elias et al. (2019)
            </Link>
            , building on the 5 SDOH groupings presented by the{" "}
            <Link
              href="https://odphp.health.gov/healthypeople/priority-areas/social-determinants-health"
              target="_blank"
              rel="noopener noreferrer"
            >
              U.S. Centers for Disease Control and Prevention
            </Link>{" "}
            (CDC).
          </p>
          <p>
            We focus on measures that exist and can be measured at neighborhood,
            regional, and geographic scales. Data may be presented at
            address-level, at multiple scales (i.e. census tract or zip code),
            and across multiple data formats (i.e. CSV versus shapefile). In our
            initial version, we focus on nation-wide measures, meaning the data
            should be available across the United States. Future versions may
            include region-specific measures, as shared by the user community.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          <AccordionCard title="Relevant" defaultOpen>
            <p>
              Data added to the Data Discovery App should have a clear
              relationship to social determinants of health, or, the non-medical
              factors that influence health outcomes (CDC). Medical data or
              health outcomes data on its own is outside the scope of inclusion
              for the Data Discovery App, though datasets that include it at a
              de-identified level, available for public use, alongside other
              SDOH measures may be incorporated.
            </p>
          </AccordionCard>

          <AccordionCard title="Community-level / Spatial">
            <p>
              The Data Discovery App prioritizes the addition of national-level
              datasets, however, the spatial resolution of the data added can
              vary, including, but not limited to: address-level, census tract,
              census block group, zip code or zip code tabulation areas, city,
              county, and state. Some data at county- or state-levels may seem
              coarse, but may include measures that are still important in
              driving local health impacts, like policy variations. The
              definition of “national-level” may vary across datasets, with some
              including the contiguous 48 states, others including Alaska and
              Hawaii, and others including U.S. territories and Native American
              Reservations.
            </p>
          </AccordionCard>

          <AccordionCard title="Temporal">
            <p>
              The Data Discovery App prefers to include data that are current
              (less than 10 years). Whenever possible, the inclusion of data
              that spans multiple years is highly encouraged, to support
              longitudinal analyses and policy evaluation. Historical datasets
              may also be included when they capture important policy changes,
              historical conditions, or unique information that cannot be
              obtained elsewhere.
            </p>
          </AccordionCard>

          <AccordionCard title="Analytical">
            <p>
              The Data Discovery App prioritizes the inclusion of downloadable
              datasets that allow users to view and analyze data in a multitude
              of ways. Image-based data may also be included (historical map
              imagery, google street view, etc.).
            </p>
            <p>
              Tabular represents data that is stored in Google Sheets, Numbers,
              or Microsoft Excel, and is often stored in .csv format. Spatial
              data includes geographic coordinates, or other methods to
              represent where data is located. Non-spatial data represents data
              that is not defined by a specific location.
            </p>
          </AccordionCard>

          <AccordionCard title="Data Quality">
            <p>
              Data quality is evaluated by considering completeness, reporting
              consistency, geographic coverage, missing values, and other
              factors that may influence interpretation. Data limitations do not
              automatically prevent inclusion, but they should be well
              understood and appropriately documented before integration into
              the Data Discovery Search Tool.
            </p>
          </AccordionCard>

          <AccordionCard title="Findable">
            <p>
              Data should be accompanied by sufficient identifying information,
              including clear titles, source organizations, release dates,
              version information, and supporting documentation. This
              information supports reliable dataset identification, future
              maintenance, and long-term management within the Data Discovery
              ecosystem.
            </p>
          </AccordionCard>

          <AccordionCard title="Accessible">
            <p>
              The Data Discovery App considers whether data can be obtained
              through stable and appropriate access mechanisms that support
              long-term maintenance. Publicly available resources are generally
              preferred, although restricted-access datasets may also be
              included when they provide important information unavailable from
              other sources.
            </p>
          </AccordionCard>

          <AccordionCard title="Interoperable">
            <p>
              Data should be compatible with the technical standards used
              throughout the Data Discovery App. File formats, geographic
              identifiers, coding schemes, and data structures should support
              efficient integration with existing datasets while minimizing
              extensive preprocessing or harmonization.
            </p>
          </AccordionCard>

          <AccordionCard title="Reusable">
            <p>
              Data should include sufficient documentation to support
              interpretation, future maintenance, and responsible reuse.
              Information describing variables, processing methods, temporal and
              spatial coverage, limitations, and licensing improves long-term
              usability and reproducibility.
            </p>
          </AccordionCard>

          <AccordionCard title="Documentation">
            <p>
              Data should be accompanied by standardized metadata describing
              their source, variables, processing methods, geographic and
              temporal coverage, limitations, and other information necessary to
              support long-term management and reuse. Detailed documentation
              requirements, typically, are provided in the More Links section of
              a selected dataset.
            </p>
          </AccordionCard>
        </div>
      </div>
    </Layout>
  );
};

export default DataDiscoveryAbout;
