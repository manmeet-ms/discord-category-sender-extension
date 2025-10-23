import { Button } from "@/components/ui/button"
import { createFileRoute } from '@tanstack/react-router';
import axios from "axios";

export const Route = createFileRoute('/')({
    component: RouteComponent,
});

function RouteComponent() {
    const arrowfunctionvariable = async () => {
        const guildId = '1129826297808420876';
        const res = await axios.get(`https://your-app.vercel.app/api/guilds/${guildId}/channels`);
        console.log(res.data); // array of channels
        const channelId = '1142389870719926363';
        await axios.post(`https://your-app.vercel.app/api/channels/${channelId}/messages`, {
            content: 'Hello from my browser extension! 🚀',
        });
    };
    let arr = [];
    for (let i = 0; i < 10; i++) {
        arr.push(i);
    }
 
    return (
        <>
            <section className="text-gray-400 bg-gray-900 body-font">
                <div className="container px-4 py-12 mx-auto flex flex-wrap">
                  <Button onClick={arrowfunctionvariable} >Button</Button>
                    <div className="flex flex-wrap ">
                        {arr.map((item, idx) => (
                            <div key={idx} className="p-1 lg:w-1/2 md:w-full">
                                <div className="flex border-2 rounded-lg border-gray-800 p-4 sm:flex-row flex-col">
                                    <div className="w-16 h-16 sm:mr-8 sm:mb-0 mb-4 inline-flex items-center justify-center rounded-full bg-gray-800 text-indigo-400 shrink-0">
                                        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10" viewBox="0 0 24 24">
                                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                                            <circle cx="12" cy="7" r="4"></circle>
                                        </svg>
                                    </div>
                                    <div className="grow">
                                        <h2 className="text-white text-lg title-font font-medium ">index-{item}</h2>
                                        <p className="leading-relaxed text-base">{item}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
