import { useParams } from 'react-router-dom';
export const TransactionDetail = () => {
  const { id } = useParams();
  return <div className="p-6"><h1 className="text-2xl font-bold">Transaction Detail</h1><p>Details for transaction {id}</p></div>;
};
