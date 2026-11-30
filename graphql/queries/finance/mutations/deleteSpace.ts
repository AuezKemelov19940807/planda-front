import { gql } from "@apollo/client";

export const DELETE_FINANCE_SPACE = gql`
  mutation DeleteFinanceSpace($id: String!) {
    deleteFinanceSpace(id: $id)
  }
`;
