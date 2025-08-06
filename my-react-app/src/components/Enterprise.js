import React from "react";

const EnterpriseProject = () => {
  return (
    <div className="min-h-screen bg-purple-50 p-6">

      <div className="bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
        <div className="bg-purple-100 py-3 px-6 rounded-t-lg border-b">
          <h3 className="text-lg font-bold text-center">Enterprise Project</h3>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Section: Details */}
            <div>
              <h4 className="text-blue-600 font-bold text-base mb-4">Details</h4>
              
              <div className="space-y-4">
                <div>
                  <div className="space-y-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Company Code <span className="text-red-500">*</span>
    </label>
    <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
      <option value="">--Search Company Code--</option>
      <option value="1000">Example 1 - 1000</option>
      <option value="2000">Example 2 - 2000</option>
      <option value="3000">Example 3 - 3000</option>
      <option value="4000">Example 4 - 4000</option>
    </select>
</div>

                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Plant
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">--Search Plant--</option>
                    <option value="1000">Plant 1 - 1000</option>
                    <option value="2000">Plant 2 - 2000</option>
                    <option value="3000">Plant 3 - 3000</option>
                    <option value="4000">Plant 4 - 4000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Project Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter Project Title"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Service Type
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">--Search Service Type--</option>
                     <option value="1000">Service 1 - 1000</option>
                    <option value="2000">Service 2 - 2000</option>
                    <option value="3000">Service 3 - 3000</option>
                    <option value="4000">Service 4 - 4000</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SAP Project Code
                  </label>
                  <input
                    type="text"
                    placeholder="SAP Project Code"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Right Section: Date */}
            <div>
              <h4 className="text-blue-600 font-bold text-base mb-4">Date</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    From Date
                  </label>
                  <input
                    type="date"
                    placeholder="From Date"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    To Date
                  </label>
                  <input
                    type="date"
                    placeholder="To Date"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Profit Center <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cost Center <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Deal Number PD
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-colors">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseProject;