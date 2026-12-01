import { gql } from "@apollo/client";

export const CATEGORIES = gql`
  query Categories($financeSpaceId: ID!) {
    categories(financeSpaceId: $financeSpaceId) {
      id
      type
      name
      icon
    }
  }
`;
