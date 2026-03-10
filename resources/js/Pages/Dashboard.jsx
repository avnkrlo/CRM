import MainLayout from "../Layouts/MainLayout"

export default function Dashboard() {
    return (
    <>
        <h1 className="font-family text-center">Hello World!</h1>
    </>
)};

Dashboard.layout = (page) => <MainLayout>{page}</MainLayout>