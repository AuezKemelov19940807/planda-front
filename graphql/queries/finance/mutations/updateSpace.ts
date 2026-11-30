import { gql } from "@apollo/client";

export const UPDATE_FINANCE_SPACE = gql`
  mutation UpdateFinanceSpace($id: String!, $input: UpdateFinanceSpaceDto!) {
    updateFinanceSpace(id: $id, input: $input) {
      id
      name
    }
  }
`;
