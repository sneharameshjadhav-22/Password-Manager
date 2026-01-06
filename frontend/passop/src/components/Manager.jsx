
import { useRef, useState, useEffect } from 'react';
import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';


const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()


        setPasswordArray(passwords);
        console.log(passwords)



    };
    useEffect(() => {
        getPasswords();



    }, []);

    const copyText = (Text) => {
        toast('copy to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(Text)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })


    }



    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {


            if (form.id) {
                await fetch("http://localhost:3000/", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ id: form.id })
                });
            }
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])

            await fetch("http://localhost:3000/", {
                method: "POST", headers: { "content-type": "application/json" },
                body: JSON.stringify({ ...form, id: uuidv4() })
            });
            //localStorage.setItem("password", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            //console.log(passwordArray)
            setform({ site: "", username: "", password: "" });
            toast('Password saved successfully', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        }

    }
    const deletePassword = async (id) => {
        console.log("deleting password with id", id);

        let c = confirm("Do you really want to delete this password");
        if (c) {
            const newPasswords = passwordArray.filter(item => item.id !== id);

            setPasswordArray(newPasswords);
            //localStorage.setItem("password", JSON.stringify(newPasswords));
            let res = await fetch("http://localhost:3000/", {
                method: "DELETE", headers: { "content-type": "application/json" },
                body: JSON.stringify({ id })
            });

            toast('Password deleted', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "light",
            });
        }








    }
    const editPassword = (id) => {
        console.log("editing password with id", id)
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id != id))
        toast('Password edited', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });

    }


    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src)


        if (ref.current.src.includes("eyecross.png")) {
            passwordRef.current.type = "password"
            ref.current.src = "eye.png"
        } else {
            ref.current.src = "eyecross.png"
            passwordRef.current.type = "text"

        }



    }

    return (
        <>





            <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
            <div className='  mycontainer'>
                <h1 className='text-4xl text font-bold text-center'>
                    <span className='text-green-700'>&lt;</span>
                    Pass
                    <span className='text-green-700'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg  text-center'>your own password manager</p>


                <div className='flex flex-col p-4  text-black  gap-8 items-center'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border  border-green-500 w-full p-4 py-1' type="text" name="site" id='site' />
                    <div className='flex flex-col md:flex-row w-full justify-between gap-8'>

                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border  border-green-500 w-full p-4 py-1' type="text" name="username" id='username' />
                        <div className='relative'>
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border  border-green-500 w-full p-4 py-1' type="password" name="password" id='' />
                            <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}><img ref={ref} className='p-1' width={30} src="eye.png" alt="eye" /> </span>
                        </div>



                    </div>
                    <button onClick={savePassword} className='flex jsutify-center items-center bg-green-600  hover:bg-green-500 rounded-full px-2 w-fit border-2 border-green-900'>

                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                        >
                        </lord-icon>
                        Save Password</button>
                </div>

                <div className="password">
                    <h2 className='font-bold text-3xl py-4'>your password</h2>
                    {passwordArray.length === 0 && <div>no password to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Delete</th>


                                </tr>
                            </thead>
                            <tbody className='bg-green-100'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className=' py-2  border border-white text-center 
                                            '> <div className='flex items-center justify-center'> <a href={item.site}
                                                target='blank'> {item.site}</a>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>

                                                    <lord-icon style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>


                                        </td>
                                        <td className='  py-2 border border-white  text-center ' >
                                            <div className='flex items-center justify-center'>{item.username}
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copyText(item.username) }} >

                                                    <lord-icon style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className=' py-2 border border-white  text-center '>
                                            <div className='flex items-center justify-center'>
                                                <span>{item.password}</span>

                                                <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.password) }}>

                                                    <lord-icon style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>


                                        </td>
                                        <td className=' py-2 border border-white  text-center '>
                                            <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/fvgfpgpu.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/oqeixref.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>


                                        </td>
                                    </tr>

                                })}



                            </tbody>
                        </table>}
                </div>
            </div>
        </>

    )
}

export default Manager
