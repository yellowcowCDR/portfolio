import * as React from "react";
import { graphql } from "gatsby";
import Portfolio, { PortfolioHead } from "../components/Portfolio";

export default function Page() {
  return <Portfolio locale="ja" />;
}

export function Head({ data }) {
  return <PortfolioHead locale="ja" siteUrl={data.site.siteMetadata.siteUrl} />;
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
