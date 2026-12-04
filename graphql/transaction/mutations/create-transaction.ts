import { gql } from "@apollo/client";

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($input: CreateTransactionDto!) {
    createTransaction(input: $input) {
      id
      amount
      categoryId
      date
      financeSpaceId
      type
    }
  }
`;
