// Components
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Download from "../utility/viewPicture";

import { useState, useEffect } from "react";
import axios from "axios";


//static images
import security from "../../public/security.jpg";
import software from "../../public/software.jpg";
import networking from "../../public/networking.jpg";
import library from "../../public/library.jpg";




let date = new Date().toLocaleDateString("en-US")
const content = [
    {
        title: "How to get", text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam error placeat ullam mollitia cupiditate repudiandae tempore. Deserunt perferendis, saepe perspiciatis hic labore doloremque, repellendus minus assumenda possimus repellat nemo sed dolores explicabo?",
        user: "Mohmmad", postedAt: date
    },
    {
        title: "How to get a life", text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsam error placeat ullam mollitia cupiditate repudiandae tempore. Deserunt perferendis, saepe perspiciatis hic labore doloremque, repellendus minus assumenda possimus repellat nemo sed dolores explicabo?",
        user: "Zain", postedAt: date
    }
]



export default function Home() {

    const [blogs, setBlogs] = useState(null);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        const getContent = async () => {
            try {
                const response = await axios.get("/homepage");
                console.log(response)
                const data = response.data
                const result = organizeByTags(data)
                console.log(result)
                setBlogs(result);
            } catch (err) {
                console.error(err)
                setError(true);
            } finally {
                setLoading(false);
            }

        }
        getContent()
    }, [])

    function organizeByTags(data) {
        return data.reduce((result, item) => {
            item.Tags.forEach((tag) => {
                const tagName = tag.name;
                if (!result[tagName]) {
                    result[tagName] = [];
                }
                result[tagName].push({
                    id: item.id,
                    name: item.name,
                    blog: item.blog,
                    imgUrl: item.imgUrl,
                    createdAt: item.createdAt,
                    updatedAt: item.updatedAt,
                    ProfileId: item.ProfileId,
                    Profile: item.Profile,
                    description: item.description
                });
            });
            return result;
        }, {});
    }

    if (error) {
        return <>Err</>
    }
    else if (loading) {
        return (
            <>
                loading...
            </>
        )
    }
    return (
        <div className="bg-white">
            <Navbar />

            {/* Hero section */}
            <main className="flex flex-col mt-24">
                <div className="w-[15%] ml-[10%] h-[2px] bg-slate-900"></div>
                <div className="w-[80%] border-x-2 border-slate-900    mx-auto text-black px-12 py-4">
                    <p className="text-3xl font-semibold py-1">Embark on a journey where academia collides with innovation.</p>
                    <p className="flex-2 text-3xl font-semibold">explore endless possibilities of the digital frontier.</p>
                </div>
                <div className="w-[15%] ml-[75%] h-[2px] bg-slate-900"></div>
                <div className="flex flex-row justify-center gap-5 p-4 mt-12">
                    <div className="pt-12">

                        <img className="w-[288px] h-44 rounded-lg" src={software} alt="" />
                    </div>
                    <div className="pb-12">

                        <img className="w-[288px] h-44 rounded-lg" src={networking} alt="" />
                    </div>
                    <div className="pt-12">

                        <img className="w-[288px] h-44 rounded-lg" src={security} alt="" />
                    </div>
                    <div className="pb-12">

                        <img className="w-[288px] h-44 rounded-lg" src={library} alt="" />
                    </div>
                </div>
            </main>
            <main className="flex md:flex-col flex-col pt-8 ">
                {/* Featured */}
                <div className="w-full flex flex-col justify-center items-center">
                    <h1 className="text-center text-2xl flex just pb-12 text-slate-900">Featured</h1>
                    <div className="w-[90%] mx-auto">
                        <div className="carousel w-full rounded-lg">
                            {blogs && blogs['Featured'].map((blog, ind) => {

                                return (
                                    <div key={blog.id} id={`item${ind + 1}`} className="flex p-4 bg-black flex-row-reverse gap-4 400 mx-auto carousel-item w-full">
                                        <div className="flex-2 justify-center  flex flex-col">
                                            <h3 className="text-left text-white text-xl py-4">{blog.name}</h3>
                                            <p className="text-left text-white text-md py-4">{blog.description ? blog.description : 'no description'}</p>
                                            <p className="text-left text-white text-md py-4">by <strong>{blog.Profile.full_name}</strong></p>
                                            <a className="btn btn-accent btn-wide mb-6" href={`/blogs/${blog.id}`} >View</a>
                                        </div>
                                        <div className="flex-2 flex justify-center items-center">
                                            <Download key={blog.id} imagePath={blog.imgUrl} />
                                        </div>
                                    </div>
                                )

                            })}

                        </div>
                    </div>
                    <div className="flex justify-center w-full py-4 gap-2">
                        {/* <a href="#item1" className="btn btn-sm bg-white">1</a>
                        <a href="#item2" className="btn btn-sm bg-white">2</a>
                        <a href="#item3" className="btn btn-sm bg-white">3</a> */}
                        {blogs && blogs['Featured'].map((blog, ind) => (
                            <a className="btn btn-sm bg-white" key={ind} href={`#item${ind+1}`}>{ind + 1}</a>
                        ))}
                    </div>
                    <div className="flex flex-col items-center">
                        <h1 className="pb-12 px-3 text-center md:text-xl text-md pt-8">like what you see! explore what the student body has to offer</h1>
                        <button className="btn md:btn-wide btn-lg  font-mono bg-gradient-to-tr from-red-500 to-hue-secondary-1 hover:from-red-700 hover:to-red-950 text-slate-50 md:text-3xl text-2xl mb-12  rounded-full ">View More</button>
                    </div>
                </div>
                {/* Important announcements */}
                <div className="flex flex-col items-center">
                    <h1 className="text-center text-slate-900 pb-8 text-2xl ">Announcements</h1>
                    <div className="flex flex-row  px-12 gap-12 pb-8">
                        {blogs['announcement'].map((blog) =>

                            <div key={blog.id} className="py-4 md:w-[90%] mx-auto flex flex-col justify-end items-start bg-red-400 px-4 text-blue-400 rounded-lg" >
                                <p className="text-left text-xs pt-4"><small>{blog.createdAt.slice(0, 10)}</small></p>
                                <h3 className="text-left text-lg py-2">{blog.name} by <strong>{blog.Profile.full_name}</strong></h3>
                                <p className="text-left text-sm py-2">{blog.description ? blog.description : 'no description'}</p>
                                <a className="btn btn-accent mb-4" href={`/blogs/${blog.id}`} >View</a>
                            </div>

                        )}

                    </div>
                </div>
            </main>

            {/* Other Blogs */}
            <div id="second" className="pb-14">

                {/* Top of the year */}
                <h1 className="text-3xl text-center text-black py-12">Top 4 Blogs of your Year!</h1>
                <div className="grid md:grid-cols-4 grid-cols-2 px-12 gap-4">
                    <div className=" pt-8  mx-auto text-black flex flex-col justify-end items-start bg-green-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-amber-400 px-4 rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-cyan-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-red-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                </div>

                <hr className="w-[80%]  bg-white mx-auto mt-12 rounded-full" />
                {/* Top of the major */}
                <h1 className="text-3xl text-center text-black py-12">Top 4 Blogs of your Major!</h1>
                <div className="grid md:grid-cols-4 grid-cols-2 px-12 gap-4">
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-amber-400 px-4 rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-red-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black  flex flex-col justify-end items-start bg-cyan-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                    <div className=" pt-8  mx-auto text-black flex flex-col justify-end items-start bg-green-400 px-4  rounded-lg ">
                        <p className="text-left text-xs pt-4"><small>{content[1].postedAt}</small></p>
                        <h3 className="text-left text-lg py-2">{content[1].title} by <strong>{content[1].user}</strong></h3>
                        <p className="text-left text-sm py-2">{content[1].text.length > 144 ? content[1].text.substring(0, 144) : content[1].text}</p>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

