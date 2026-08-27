import AIAssistant
  from "../components/AIAssistant";

export default function AIAssistantPage({
  context
}) {

  return (

    <div className="page">

      <AIAssistant
        context={context}
      />

    </div>
  );
}