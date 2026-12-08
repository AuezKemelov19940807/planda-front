import { gql } from "@apollo/client";

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($id: String!, $input: UpdateTransactionDto!) {
    updateTransaction(id: $id, input: $input) {
      id
    }
  }
`;
