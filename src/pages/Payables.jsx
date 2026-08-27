import PayableTable
  from "../components/PayableTable";

export default function Payables({
  context
}) {

  return (

    <div className="page">

      <PayableTable
        data={context.payables}
      />

    </div>
  );
}