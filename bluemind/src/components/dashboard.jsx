import Hero from "../sections/hero";
import Visuals from "../sections/visuals";

const Dashboard = () => {
    return (
        <div className="flex flex-col bg-blue-700 text-white  w-full min-h-screen">
            <Hero />
            <h1 className="text-xl mx-6 font-bold text-amber-50">Marine Data Dashboard</h1>
            <div className="mt-8 bg-white rounded-xl p-6 text-black">
                <Visuals />
            </div>
        </div>
    );
}

export default Dashboard;