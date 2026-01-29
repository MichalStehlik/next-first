export default function Page({ params }: { params: { id: string } }) {
    return (
        <>
            <h1>Admin Article Detail Page</h1>
            <p>Viewing details for article ID: {params.id}</p>
        </>
    );
}