import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addRow } from "../redux/tableSlice";

const Form = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(
      addRow({
        ...data,
        age: Number(data.age),
      })
    );
    reset();
  };

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 border">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          ➕ Add New Record
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* this name section to  */}
          <div>
            <input
              placeholder="Full Name"
              {...register("name", { required: "Name is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {/* this is email */}
          <div>
            <input
              placeholder="Email Address"
              {...register("email", { required: "Email is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* this is age section */}
          <div>
            <input
              type="number"
              placeholder="Age"
              {...register("age", { required: "Age is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/*  this is city section */}
          <div>
            <input
              placeholder="City"
              {...register("city", { required: "City is required" })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* this is button section */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white
              bg-gradient-to-r from-blue-600 to-indigo-600
              hover:from-blue-700 hover:to-indigo-700
              transition-all duration-300 shadow-lg"
            >
              Add Data 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
