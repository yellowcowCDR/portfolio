import * as React from "react";
import { graphql } from "gatsby";
import Portfolio, { PortfolioHead } from "../components/Portfolio";

export default function Page() {
  return <Portfolio locale="en" />;
}

export function Head({ data }) {
  return <PortfolioHead locale="en" siteUrl={data.site.siteMetadata.siteUrl} />;
}

export const query = graphql`
  query {
    site {
      siteMetadata {
        siteUrl
      }
    }
  }
`;
