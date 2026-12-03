import { gql } from "@apollo/client";

export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory(
    $categoryId: ID!
    $financeSpaceId: ID!
    $input: CategoryUpdateDto!
  ) {
    updateCategory(
      categoryId: $categoryId
      financeSpaceId: $financeSpaceId
      input: $input
    ) {
      name
      id
      financeSpaceId
      icon
    }
  }
`;
