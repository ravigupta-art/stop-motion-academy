import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, AlertCircle, Clock, CheckSquare } from 'lucide-react';
import { Language } from '../types';

interface InstructorProps {
  lang: Language;
}

const data = [
  { name: 'Day 0', completed: 25 },
  { name: 'Day 1', completed: 22 },
  { name: 'Day 2', completed: 18 },
  { name: 'Day 3', completed: 15 },
  { name: 'Day 4', completed: 10 },
  { name: 'Day 5', completed: 5 },
  { name: 'Day 6', completed: 2 },
];

const students = [
    { id: 1, name: "Aarav Patel", progress: 85, status: "Active" },
    { id: 2, name: "Ishita Gupta", progress: 40, status: "Stuck" },
    { id: 3, name: "Vihaan Singh", progress: 60, status: "Active" },
    { id: 4, name: "Priya Sharma", progress: 90, status: "Review Needed" },
    { id: 5, name: "Rohan Das", progress: 20, status: "Inactive" },
];

export const InstructorDashboard: React.FC<InstructorProps> = ({ lang }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
        <h1 className="text-3xl font-display font-bold">Instructor Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border-2 border-outline shadow-sm flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Users size={24} /></div>
                <div>
                    <div className="text-2xl font-bold">28</div>
                    <div className="text-xs text-gray-500 font-bold uppercase">Active Learners</div>
                </div>
            </div>
             <div className="bg-white p-5 rounded-2xl border-2 border-outline shadow-sm flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full text-green-600"><CheckSquare size={24} /></div>
                <div>
                    <div className="text-2xl font-bold">64%</div>
                    <div className="text-xs text-gray-500 font-bold uppercase">Completion Rate</div>
                </div>
            </div>
             <div className="bg-white p-5 rounded-2xl border-2 border-outline shadow-sm flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-full text-orange-600"><Clock size={24} /></div>
                <div>
                    <div className="text-2xl font-bold">12m</div>
                    <div className="text-xs text-gray-500 font-bold uppercase">Avg. Time/Day</div>
                </div>
            </div>
             <div className="bg-white p-5 rounded-2xl border-2 border-outline shadow-sm flex items-center gap-4">
                <div className="bg-red-100 p-3 rounded-full text-red-600"><AlertCircle size={24} /></div>
                <div>
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-xs text-gray-500 font-bold uppercase">Needs Review</div>
                </div>
            </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-2xl border-2 border-outline">
            <h3 className="font-bold text-lg mb-6">Class Progression</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                        <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip 
                            cursor={{fill: '#f4f4f5'}}
                            contentStyle={{borderRadius: '12px', border: '2px solid black', boxShadow: '4px 4px 0px 0px rgba(0,0,0,1)'}}
                        />
                        <Bar dataKey="completed" fill="#F26D6D" radius={[6, 6, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Student Table */}
        <div className="bg-white rounded-2xl border-2 border-outline overflow-hidden">
            <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-lg">Learner List</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-bold">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Progress</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm font-medium">
                        {students.map(student => (
                            <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4">{student.name}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                        student.status === 'Active' ? 'bg-green-100 text-green-700' :
                                        student.status === 'Stuck' ? 'bg-orange-100 text-orange-700' :
                                        student.status === 'Review Needed' ? 'bg-blue-100 text-blue-700' :
                                        'bg-gray-100 text-gray-600'
                                    }`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="w-full max-w-[100px] bg-gray-200 h-2 rounded-full overflow-hidden">
                                        <div className="bg-secondary h-full" style={{width: `${student.progress}%`}}></div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <button className="text-primary hover:underline">View Details</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};