import ReceivableTable
  from "../components/ReceivableTable";

export default function Receivables({
  context
}) {

  return (

    <div className="page">

      <ReceivableTable
        data={context.receivables}
      />

    </div>
  );
}