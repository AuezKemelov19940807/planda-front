import { gql } from "@apollo/client";

export const REMOVE_CATEGORY = gql`
  mutation RemoveCategory($categoryId: ID!, $financeSpaceId: ID!) {
    removeCategory(categoryId: $categoryId, financeSpaceId: $financeSpaceId)
  }
`;
