import Counter from "../../components/Counter";
import Text from "../../components/Text";
import ApiFetch from "@/components/ApiFetch";

export default async function Page() {
    return (
        <>
            <h1>Admin Dashboard</h1>
            <Counter />
            <Text content="Hello World" />
            <ApiFetch />
        </>
    );
    }