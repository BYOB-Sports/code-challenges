import { useState } from "react";
import CourtsList from "../src/pages/CourtList";
import CourtDetail from "./pages/CourtDetail";

export default function App() {
	const [selectedId, setSelectedId] = useState<number | null>(null);

	if (selectedId)
		return <CourtDetail id={selectedId} onBack={() => setSelectedId(null)} />;

	return <CourtsList onSelectCourt={setSelectedId} />;
}
