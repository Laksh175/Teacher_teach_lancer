import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Nav from '../Nav/Nav';
import { getLectureWiseUser } from '../../store/action/getData';
import { connect } from 'react-redux';

const LectureList = ({ res, dispatch }) => {
    const [search, setSearch] = useState()
    const [data, setData] = useState([]);
    const params = useParams();
    const code = params.code
    console.log("coded", code);

    useEffect(() => {
        dispatch(getLectureWiseUser(code))
    }, [])

    useEffect(() => {
        const dataa = res.data && res.data.data && res.data.data.data;
        if (dataa) {
            setData(dataa);
        }

    }, [res])

    return (
        <>
            <Nav title="" />
            <div className='tea_list w-[100%] max-w-7xl mb-12 xl:mb-0 px-4 mx-auto mt-24'>
                <div class="teacher_list relative flex flex-col min-w-0 break-words bg-white w-[100%] mb-6  rounded ">
                    <div class="rounded-t mb-0 px-4 py-3 border-0">
                        <div class="flex flex-wrap items-start">
                            <div class="relative w-full px-0 max-w-full flex-grow flex-1">
                                <div class='max-w-md mx-auto'>
                                    <div class="relative flex items-start w-[80%] h-10 rounded-lg focus-within:shadow-lg bg-white overflow-hidden border">
                                        <div class="grid place-items-cente  r h-full w-12 text-gray-300">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                            </svg>
                                        </div>
                                        <input
                                            class="peer h-full w-full outline-none text-sm text-gray-700 pr-2 border-0"
                                            type="text"
                                            placeholder="Search something.."
                                            value={search}
                                            onChange={(e) => { setSearch(e.target.value) }} />
                                    </div>
                                </div>
                            </div>
                            <div class="relative w-full px-4 max-w-full flex-grow flex-1 text-right">
                            </div>
                        </div>
                    </div>

                    <div class="block w-[100%] h-[50vh] overflow-x-auto">
                        <table class="items-center w-[100%] bg-transparent border-collapse">
                            <thead className=''>
                                <tr className='text-center '>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        Name
                                    </th>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        Email
                                    </th>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid  text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        Mobile No
                                    </th>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid  text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        City
                                    </th>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        Wallet
                                    </th>
                                    <th class="px-6 bg-[#3DC0DF] text-[#fff] align-middle border border-solid text-center border-blueGray-100 py-3 text-xs uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                                        mother_tongue
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {data[0] ? data.map((val) => {
                                    return (
                                        <>
                                            <tr>
                                                <th class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 text-left text-blueGray-700 ">
                                                    {val.first_name}
                                                </th>
                                                <th class="border-t-0 px-6 align-middle border-l-0 border-r-0 capitalize text-xs whitespace-nowrap p-4 text-left text-blueGray-700 ">
                                                    {val.email}
                                                </th>
                                                <td class="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 ">
                                                    {val.mobile}
                                                </td>
                                                <td class="border-t-0 px-6 align-center border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                                                    {val.city}
                                                </td>
                                                <td class="border-t-0 px-6 align-middle  capitalize  border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                                                    {val.wallet}
                                                </td>
                                                <td class="border-t-0 px-6 align-mid   capitalize   dle border-l-0 border-r-0 text-xs whitespace-nowrap p-4">
                                                    {val.mother_tongue}
                                                </td>
                                            </tr>
                                        </>
                                    )
                                }) : <>
                                    <tr className='my-3'>
                                        <th colspan="5" ><h1 className='text-[24px] mt-5'>Data not found</h1></th>
                                    </tr>
                                </>}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

const mapStateToProps = (state) => ({
    res: state.getLectureWiseUser
})
export default connect(mapStateToProps)(LectureList)