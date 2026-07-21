import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Upload, MapPin } from "lucide-react";

import { donationService } from "../../services/donationService";
import { FOOD_CATEGORIES, FOOD_TYPES } from "../../utils/constants";

export default function CreateDonation() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [location, setLocation] = useState({
    latitude: "",
    longitude: "",
  });

  const [loadingLocation, setLoadingLocation] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported");
      setLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLoadingLocation(false);
      },
      () => {
        toast.error("Unable to fetch location");

        setLoadingLocation(false);
      },
    );
  }, []);

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImageFile(file);

    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values) => {
    try {
      const fd = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          fd.append(key, value);
        }
      });

      fd.append("latitude", location.latitude);
      fd.append("longitude", location.longitude);

      if (imageFile) {
        fd.append("image", imageFile);
      }

      console.log("========== FRONTEND ==========");
      console.log("Location:", location);

      for (const pair of fd.entries()) {
        console.log(pair[0], pair[1]);
      }

      const response = await donationService.create(fd);

      console.log("Response:", response);

      toast.success("Donation posted successfully");

      navigate("/donor/my-donations");
    } catch (err) {
      console.error("Frontend error:", err);

      console.error("Backend response:", err?.response?.data);

      toast.error(err?.response?.data?.message || "Failed to create donation");
    }
  };

  const inputCls =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#334155] dark:bg-[#0F172A]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <h2 className="text-lg font-semibold">Donation details</h2>

        <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">
          Provide accurate details so foundations can act quickly.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Food name</label>

            <input
              {...register("foodName", {
                required: "Required",
              })}
              className={inputCls}
            />

            {errors.foodName && (
              <p className="mt-1 text-xs text-red-500">{errors.foodName.message}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>

            <select
              {...register("category", {
                required: "Required",
              })}
              className={inputCls}
            >
              <option value="">Select...</option>

              {FOOD_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Food type</label>

            <select
              {...register("foodType", {
                required: "Required",
              })}
              className={inputCls}
            >
              <option value="">Select...</option>

              {FOOD_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Quantity</label>

            <input
              {...register("quantity", {
                required: "Required",
              })}
              placeholder="e.g. 20kg"
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Serves how many</label>

            <input
              type="number"
              min="1"
              {...register("servesPeople", {
                required: "Required",
                valueAsNumber: true,
              })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Preparation time</label>

            <input type="datetime-local" {...register("preparationTime")} className={inputCls} />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Expiry time</label>

            <input
              type="datetime-local"
              {...register("expiryTime", {
                required: "Required",
              })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Contact number</label>

            <input
              {...register("contactNumber", {
                required: "Required",
              })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Address</label>

            <input
              {...register("address", {
                required: "Required",
              })}
              className={inputCls}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Description</label>

            <textarea rows={3} {...register("description")} className={inputCls} />
          </div>

          <div className="sm:col-span-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#2563EB]" />

              <p className="text-sm font-medium">Current location</p>
            </div>

            {loadingLocation ? (
              <p className="mt-2 text-sm text-[#6B7280]">Fetching your location...</p>
            ) : (
              <div className="mt-2 space-y-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">
                <p>Latitude: {location.latitude}</p>

                <p>Longitude: {location.longitude}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <label className="mb-1 block text-sm font-medium">Photo</label>

          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#E5E7EB] bg-[#F8FAFC] px-4 py-8 text-sm text-[#6B7280] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A]">
            <Upload className="h-4 w-4" />

            {imageFile ? imageFile.name : "Click to upload an image"}

            <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </label>

          {preview && (
            <img src={preview} alt="Preview" className="mt-4 h-52 w-full rounded-xl object-cover" />
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-sm font-medium dark:border-[#334155]"
        >
          Cancel
        </button>

        <button
          disabled={isSubmitting || loadingLocation}
          className="rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Posting..." : "Post donation"}
        </button>
      </div>
    </form>
  );
}
