import CallPage, { List, ListItem, NumberedList, PageSection, Paragraph, SubList } from "@/components/CallPage";
import { SideMenuItem } from "@/components/SideMenu";
import FullWidthImage from "@/components/FullWidthImage";
import ButtonWithIcon from "@/components/homepage/buttonwithicon";
import Link from "next/link";
import React from "react";

const theProgram = { id: "the-program", title: "The Program" };
const timeCommitment = { id: "time-commitment", title: "Time Commitment" };
const stipend = { id: "stipend", title: "Stipend" };
const lookingFor = { id: "who-we-look-for", title: "Who We Look For" };
const eligibility = { id: "eligibility", title: "Eligibility" };
const howToApply = { id: "how-to-apply", title: "How to Apply" };
const dates = { id: "workshop-symposium-dates", title: "Workshop & Symposium Dates" };
const requirements = { id: "application-requirements", title: "Application Requirements" };
const infoSession = { id: "information-session", title: "Fellowship Program Information Session" };

const menu: SideMenuItem[] = [
  { ...theProgram, children: [timeCommitment, stipend] },
  { ...lookingFor, children: [eligibility] },
  { ...howToApply, children: [dates, requirements, infoSession] },
];

export default function AboutProgram() {
  return (
    <CallPage title="About the Fellows Program" image={{ src: "/images/about-fellowship.png", alt: "", width: 2600, height: 1200 }} menu={menu}>
      <Paragraph>
        The <strong>SDOH & PLACE Fellowship Program</strong> is a part-time virtual program where Ambassadors
        learn how to develop a social determinants of health (SDOH) place-based visualization (e.g.,
        asset map, story map, thematic map, or dashboard) based on a human-centered design (HCD)
        framework and participatory design principles.
      </Paragraph>
      <br />
      <Paragraph>
        Ambassadors, as part of the program, are walked through{" "}
        <Link href={'https://toolkit.sdohplace.org/'} target='_blank' rel='noopener noreferrer'>the Dashboard Toolkit</Link>, a free
        resource developed by the SDOH & Place Project Team available on our website. Additionally,
        Ambassadors help shape the design of the Dashboard Toolkit, improving a core part of the
        SDOH & Place project each year.
      </Paragraph>

      <PageSection item={theProgram}>
        <Paragraph>
          This program includes six virtual modules that strengthen Ambassadors’ design and technical
          skills, enabling them to create compelling place-based visualizations using SDOH data. The
          program features an introduction to human-centered design (HCD) and participatory design
          principles. HCD and participatory design principles emphasize social and spatial equity by
          advocating for the development of user-friendly applications in collaboration with the
          communities that will use them, rather than simply for them. Furthermore, given that a
          substantial portion of SDOH and place-related data is geospatial in nature, our program
          highlights essential skills in spatial data wrangling, place-based visualizations, and spatial
          analysis. Upon completing the program, Ambassadors are capable of developing their own
          application or prototype, which they may potentially refine within the context of their SDOH
          projects.
        </Paragraph>
        <br />
        <Paragraph>
          Ambassadors are introduced to a range of free and/or open-source GIS technologies to
          enhance their design, analysis, and data communication skills. Ambassadors choose from
          technologies that range from no-code options like StoryMapJS and uMap, to those that require
          coding, such as R and MapBox GL, to create compelling place-based visualizations
          communicating their SDOH findings and health initiatives.
        </Paragraph>
        <br />
        <Paragraph>
          Across multiple cohorts, Ambassadors have created impactful projects for the advancement of
          health equity within their communities. Notable examples include:{" "}
          <Link href={'/showcase/hope-education-art-heat-chicago'} target='_blank' rel='noopener noreferrer'>Beth Beyer</Link>, who created the
          Hope, Education, & Art (HEAT) Chicago Map, an environmental-justice asset map, and{" "}
          <Link href={'/showcase/uncovering-the-factors-of-diabetes-a-multi-level-sdoh-analysis-using-ai-and-geospatial-techniques'} target='_blank' rel='noopener noreferrer'>Brian Chen</Link>, who created an SDOH dashboard to support public health intervention in treating
          diabetes. You can see more project examples by checking out the{" "}
          <Link href={'/showcase'} target='_blank' rel='noopener noreferrer'>Fellows Showcase page</Link>.
        </Paragraph>

        <PageSection item={timeCommitment} sub>
          <Paragraph>
            The SDOH & Place fellowship program roughly spans from late April to late July. The total time
            commitment required from Ambassadors during the program is about 40 hours split into the
            following:

            <NumberedList>
              <ListItem>Six 2-hour virtual workshops covering each module of{" "}
                <Link href={'https://toolkit.sdohplace.org/'} target='_blank' rel='noopener noreferrer'>the Dashboard Toolkit</Link>
              </ListItem>
              <ListItem>5 hours of individual practice per session topic (learning & practice)</ListItem>
              <ListItem>10 hours of development time to finalize and share the prototype</ListItem>
            </NumberedList>
          </Paragraph>
          <br />
          <Paragraph>
            In addition, all Ambassadors present their final prototypes at a{" "}
            <strong>2-day conference in Chicago, IL, in early Fall</strong>.
          </Paragraph>
        </PageSection>

        <PageSection item={stipend} sub>
          <Paragraph>
            All Ambassadors* receive the following:

            <List>
              <ListItem>$5,000 for the development of the proposed project
                <SubList>
                  <ListItem>$2,000 at the beginning of the Program</ListItem>
                  <ListItem>$3,000 following completion of the Program</ListItem>
                </SubList>
              </ListItem>
              <ListItem>Travel funding to attend the 2-day conference in Chicago, IL.</ListItem>
            </List>
          </Paragraph>
          <br />
          <Paragraph>
            The $5,000 stipend is for the Ambassador’s time in working through the program, and it is up to
            the individual how they would like to use the stipend. Ambassadors have used this stipend to
            fund participant costs (such as interviews and focus group meetings), project-related travel, and
            software purchases. Travel funding helps cover the cost of lodging and travel to the conference
            in Chicago.
          </Paragraph>
          <br />
          <Paragraph>
            *Each year we also have a few spots available for ambassadors who would like to
            attend the program but are unable to accept stipends (i.e., government employees, etc.).
            Applications for these seats remain competitive as we can only accept a limited number.
          </Paragraph>
        </PageSection>
      </PageSection>

      <PageSection item={lookingFor}>
        <Paragraph>
          Each year, we seek individuals in the field of health equity, regardless of their experience level.
          We recognize health equity as an interdisciplinary field, and welcome applicants from fields such
          as urban planning, sociology, geography, public health, and community organizing, etc. We
          welcome individuals who are part of larger organizations and have the time and enthusiasm to
          bring their data visualization projects to fruition. Given that this program is a collaborative
          initiative, we are particularly interested in individuals who can provide their current expertise
          within the field of health equity. Ideal candidates have some experience with basic statistical
          software and database filters (e.g., Excel and Google spreadsheets) and simple web-mapping
          applications (e.g., Google Maps and Tripline). Above all, we highly value individuals who are
          determined to advance their skills in these areas—and bring their work in health equity—to a
          higher level.
        </Paragraph>
        <br />
        <Paragraph>
          Prospective candidates already have a general novel project in mind for their realm of health
          equity, but they might need more skills or knowledge to get started. These potential ventures
          could encompass diverse place-based visualizations and equity objectives, such as creating a
          resource map of healthy food options for a community-based group, translating research
          findings on pollution impacts in a neighborhood, or producing a story map to advocate for health
          initiatives within vulnerable populations. Moreover, these projects may be enhanced, expanded,
          or adapted with the assistance of the Healthy Regions and Policies Lab team during the
          program.
        </Paragraph>

        <PageSection item={eligibility} sub>
          <Paragraph>
            In summary, prospective Ambassadors are eligible to participate in the Fellowship Program if
            they:

            <NumberedList>
              <ListItem>Currently work, conduct research, and/or advocate in the field of health equity.</ListItem>
              <ListItem>Have experience with basic statistical software, database filters, and simple web-mapping applications.</ListItem>
              <ListItem>Have a novel health equity project in mind.</ListItem>
            </NumberedList>
          </Paragraph>
          <br />
          <Paragraph>
            <strong>Foreign Nationals:</strong> At this time, we are only able to provide stipends & travel funding for{" "}
            <strong>U.S. based applicants</strong>. See a complete list of eligibility details{" "}
            <Link href={'https://docs.google.com/document/d/1-DZHi6Wn47toMPNyGXUgUbvqwUkOeD0DfBubEdQ7E4Q/edit?usp=sharing'} target='_blank' rel='noopener noreferrer'>here</Link>
            . If your immigration status is not
            on the list, we will unfortunately be unable to admit you to the SDOH & Place Fellowship
            program. Additionally, if your immigration status is eligible, please note that it may take on
            average longer to receive your stipend than for U.S. Citizens. See the FAQ for more information.
          </Paragraph>
          <br />
          <Paragraph>
            <strong>Persons Affiliated with the University of Illinois Urbana-Champaign:</strong> We will still review
            applications from individuals affiliated with the U of I System, but please note that the $5,000
            stipend will be disbursed differently than to those unaffiliated with the University. See FAQ for
            more information.
          </Paragraph>
        </PageSection>
      </PageSection>

      <FullWidthImage src="/images/cfa-fellowship.png" alt="" width={1000} height={800} className="mt-14" />

      <PageSection item={howToApply}>
        <Paragraph>
          <strong>
            Applications for the 2027 SDOH & Place Fellowship Program will open on Friday, Jan.
            8th, 2027, and are due by Monday, March 1st, 2027.
          </strong>
        </Paragraph>
        <br />
        <ButtonWithIcon
          noBox={true}
          label={"Access the SDOH & Place Fellowship Application"}
          fillColor={"frenchviolet"}
          labelColor={"white"}
          onClick={() => window.open('https://go.illinois.edu/SDOH-27-APPLY', '_blank')}
        ></ButtonWithIcon>
        <Paragraph className="mt-3 text-base">
          You may also access the application through the following url:{" "}
          <Link href={'https://go.illinois.edu/SDOH-27-APPLY'} target='_blank' rel='noopener noreferrer'>go.illinois.edu/SDOH-27-APPLY</Link>.
        </Paragraph>

        <PageSection item={dates} sub>
          <Paragraph>
            <strong>Module Workshops</strong> are planned for the following dates and times:

            <NumberedList>
              <ListItem>Friday, April 30th, 2027, from 10 AM- 12 PM CDT</ListItem>
              <ListItem>Friday, May 14th, 2027, from 10 AM- 12 PM CDT</ListItem>
              <ListItem>Friday, May 28th, 2027, from 10 AM- 12 PM CDT</ListItem>
              <ListItem>Friday, June 25th, 2027, from 10 AM- 12 PM CDT</ListItem>
              <ListItem>Friday, July 23rd, 2027, from 10 AM- 12 PM CDT</ListItem>
              <ListItem>Friday, Aug. 6th, 2027, from 10 AM- 12 PM CDT</ListItem>
            </NumberedList>
          </Paragraph>
          <br />
          <Paragraph>
            <strong>The 2027 Symposium</strong> is currently planned for Oct. 6th through Oct. 8th, 2027.
          </Paragraph>
        </PageSection>

        <PageSection item={requirements} sub>
          <Paragraph>
            In addition to a completed application, the following items are required and will be attached to
            each application:

            <NumberedList>
              <ListItem>A 500-word MAX statement detailing the proposed SDOH and place-based equity project to be developed.</ListItem>
              <ListItem>Provide availability for each workshop. <strong>Priority will be given to those who can attend all workshops.</strong></ListItem>
              <ListItem>Be able to attend the 2-day conference Oct.6th to Oct.8th, 2027.</ListItem>
              <ListItem>Provide a Resume/CV detailing work in health equity. No experience in data dashboard development is required.</ListItem>
              <ListItem>One letter of recommendation.</ListItem>
            </NumberedList>
          </Paragraph>
          <br />
          <Paragraph>
            Applications are due on <strong>Monday, March 1st, 2027, at 11:59 PM CST</strong>. The program will start
            with the first Workshop on Friday, April 30th, 2027. If you have any additional questions, please
            contact Marc Astacio-Palmer (<Link href={'mailto:mastacio@illinois.edu'} target='_blank' rel='noopener noreferrer'>mastacio@illinois.edu</Link>).
          </Paragraph>
        </PageSection>

        <PageSection item={infoSession} sub>
          <Paragraph>
            <strong>When:</strong> TBD
            <br />
            <strong>Where:</strong> Virtual, over Zoom. Register Here.
          </Paragraph>
          <br />
          <Paragraph>
            Need help with your application? Come join the virtual information session covering
            expectations for the SDOH & Place Fellowship in more detail, recommendations for writing your
            project proposal and how to craft your application, and the expectations of ambassadors of the
            SDOH & Place Fellowship Program should you get accepted.
          </Paragraph>
          <br />
          <Paragraph>
            If you can&apos;t make this information session, don&apos;t worry! You&apos;ll be able to view this year&apos;s session
            on our YouTube after the session is complete:{" "}
            <Link href={'https://youtube.com/@healthyregionspolicieslab?si=mj2LE894kFz79lwt'} target='_blank' rel='noopener noreferrer'>https://youtube.com/@healthyregionspolicieslab?si=mj2LE894kFz79lwt</Link>.
          </Paragraph>
        </PageSection>
      </PageSection>
    </CallPage>
  );
}
