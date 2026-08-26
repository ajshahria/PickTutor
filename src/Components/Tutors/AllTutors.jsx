"use client";
import { useState } from "react";
import AllTutorsCard from "./AllTutorsCard";
import { Input, Button } from "@heroui/react";
import { Calendar, RefreshCw } from "lucide-react";

const AllTutors = ({ tutorInfo }) => {
    const [tutors, setTutors] = useState(tutorInfo || []);
    const [searchTerm, setSearchTerm] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleSearchAndFilter = async () => {
        let url = `${process.env.NEXT_PUBLIC_SERVER_URI}/tutors?search=${encodeURIComponent(searchTerm)}`;
        if (startDate) url += `&startDate=${encodeURIComponent(startDate)}`;
        if (endDate) url += `&endDate=${encodeURIComponent(endDate)}`;

        try {
            const res = await fetch(url);
            const data = await res.json();
            setTutors(data);
        } catch (error) {
            console.error("Error searching tutors:", error);
        }
    };

    const handleReset = async () => {
        setSearchTerm("");
        setStartDate("");
        setEndDate("");
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/tutors`);
            const data = await res.json();
            setTutors(data);
        } catch (error) {
            console.error("Error resetting tutors:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0A0F1C] py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black text-blue-900 dark:text-white mb-4">
                        Find Your Perfect Tutor
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Explore our verified professional tutors across various subjects.
                    </p>
                </div>

                {/* Search & Filter Section */}
                <div className="w-full max-w-4xl mx-auto mb-12 bg-white dark:bg-gray-800 p-6 rounded-[28px] shadow-2xl shadow-blue-100 dark:shadow-none border border-gray-100 dark:border-gray-700 flex flex-col gap-6">
                    {/* Search Input Bar */}
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="w-full relative flex items-center">
                            <Input
                                type="text"
                                placeholder="Find by tutor name..."
                                variant="flat"
                                radius="lg"
                                size="lg"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSearchAndFilter()}
                                classNames={{
                                    input: "text-base ml-2",
                                    inputWrapper: "bg-gray-50 dark:bg-gray-900 border-none shadow-none",
                                }}
                                startContent={
                                    <svg className="w-6 h-6 text-blue-500 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                }
                                className="w-full"
                            />
                        </div>
                        <Button
                            onClick={handleSearchAndFilter}
                            color="primary"
                            radius="xl"
                            size="lg"
                            className="w-full sm:w-auto font-bold px-8 h-12 text-base shadow-lg shadow-blue-500/30 transition-transform active:scale-95"
                        >
                            Search
                        </Button>
                    </div>

                    {/* Date Range Filter Controls */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span>Filter by Session Start Date:</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                            <div className="flex items-center gap-2 flex-1 md:flex-initial">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">From:</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="flex items-center gap-2 flex-1 md:flex-initial">
                                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">To:</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <Button
                                onClick={handleSearchAndFilter}
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-5 h-9"
                            >
                                Apply Filter
                            </Button>

                            <Button
                                onClick={handleReset}
                                size="sm"
                                variant="flat"
                                className="font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl h-9 flex items-center gap-1"
                            >
                                <RefreshCw className="w-3.5 h-3.5" />
                                Reset
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Tutors Grid (3-column layout) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tutors.map((tutor) => (
                        <AllTutorsCard key={tutor._id} tutor={tutor} />
                    ))}
                </div>

                {/* No Data State */}
                {tutors.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-bold text-gray-400">No Tutors Found!</h3>
                        <p className="text-gray-500 mt-2">Try adjusting your search criteria or date filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AllTutors;