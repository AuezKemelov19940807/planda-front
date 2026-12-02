import { gql } from "@apollo/client";

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($financeSpaceId: ID!, $input: CategoryCreateDto!) {
    createCategory(financeSpaceId: $financeSpaceId, input: $input) {
      name
      id
      financeSpaceId
      icon
    }
  }
`;
