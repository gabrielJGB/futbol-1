import React from 'react'
import { darkMode } from '@/signals/common';
import Title from './Title'

const Positions = ({ game }) => {

    const standings = game.standings


    return (
        <div class={"flex justify-center items-center flex-col gap-1 rounded-lg bg-b2/30 p-2 shadow shadow-zinc-950 "}>

            <Title text={standings.title}/>

            <table class={` shadow shadow-gray-900 mt-2 ${darkMode.value ? "bg-slate-700 text-white" : "bg-gray-600 text-black"} w-full  border-separate border-spacing-[1px]`} >

                <thead>
                    <tr class={"text-[14px]"}>
                        <th class={"bg-black text-white"}>#</th>
                        <th class={"bg-black text-white"}>Equipo</th>
                        {
                            standings.columns.map((col) => (
                                <th class={"bg-black "}>{col.display_name}</th>
                            ))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        standings.rows.map((row, i) => (
                            <tr class={"text-[15px]"} >
                                <td class={` ${darkMode.value ? "bg-slate-800 text-white" : "bg-gray-300 text-black"}  font-semibold text-center px-1`}>
                                    {row.num}
                                </td>
                                <td class={`flex flex-row items-center gap-1 pl-1 ${darkMode.value ? "bg-slate-800 text-white" : "bg-gray-300 text-black"}  `}>
                                    <img
                                        src={`https://api.promiedos.com.ar/images/team/${row.entity.object.id}/1`}
                                        className="h-4 object-contain"
                                        alt="Escudo Equipo"
                                    />
                                    {row.entity.object.name}
                                </td>
                                {
                                    row.values.map((item) => (
                                        <td class={`${darkMode.value ? "bg-slate-800 text-white" : "bg-gray-300 text-black"}  text-center`}>{item.value}</td>
                                    ))
                                }
                            </tr>
                        ))
                    }
                </tbody>
            </table>



        </div>
    )
}

export default Positions
