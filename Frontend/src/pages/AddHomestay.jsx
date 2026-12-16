import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  Image,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";

import { createHomestay } from "../services/homestayApi";

const AMENITIES = [
  "Wi-Fi",
  "Parking",
  "Air Conditioning",
  "Breakfast",
  "Kitchen",
  "TV",
  "Hot Water",
  "Power Backup",
];

function AddHomestay() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",

    city: "",
    state: "",
    address: "",

    pricePerNight: "",
    maxGuests: "",
    bedrooms: "",
    bathrooms: "",

    latitude: "",
    longitude: "",

    amenities: [],
    images: [""],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const toggleAmenity = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);

      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter(
              (item) => item !== amenity
            )
          : [...prev.amenities, amenity],
      };
    });
  };

  const updateImage = (index, value) => {
    const updatedImages = [...formData.images];

    updatedImages[index] = value;

    setFormData((prev) => ({
      ...prev,
      images: updatedImages,
    }));
  };

  const addImageField = () => {
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ""],
    }));
  };

  const removeImageField = (index) => {
    if (formData.images.length === 1) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter(
        (_, imageIndex) => imageIndex !== index
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.name ||
      !formData.description ||
      !formData.city ||
      !formData.state ||
      !formData.address ||
      !formData.pricePerNight ||
      !formData.maxGuests ||
      !formData.bedrooms ||
      !formData.bathrooms
    ) {
      setError(
        "Please fill all required fields."
      );
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name,
        description: formData.description,

        location: {
          city: formData.city,
          state: formData.state,
          address: formData.address,
          latitude: formData.latitude
            ? Number(formData.latitude)
            : undefined,
          longitude: formData.longitude
            ? Number(formData.longitude)
            : undefined,
        },

        pricePerNight: Number(
          formData.pricePerNight
        ),

        maxGuests: Number(
          formData.maxGuests
        ),

        bedrooms: Number(
          formData.bedrooms
        ),

        bathrooms: Number(
          formData.bathrooms
        ),

        amenities: formData.amenities,

        images: formData.images.filter(
          (image) => image.trim() !== ""
        ),
      };

      await createHomestay(payload);

      setSuccess(
        "Your homestay has been submitted for verification."
      );

      setTimeout(() => {
        navigate("/host");
      }, 1500);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create homestay."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-5xl px-6 py-10">

        {/* Header */}
        <div className="mb-8">

          <button
            onClick={() => navigate("/host")}
            className="mb-5 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-emerald-600"
          >
            <ArrowLeft size={17} />
            Back to dashboard
          </button>

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Home size={24} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Add Your Homestay
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Tell travelers what makes your place special.
              </p>
            </div>

          </div>

        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-700">
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-7"
        >

          {/* Basic Information */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">

            <SectionTitle
              title="Basic Information"
              description="Introduce your property to travelers."
            />

            <div className="mt-6 space-y-5">

              <Input
                label="Homestay Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. The Heritage Courtyard"
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell travelers about your homestay, neighborhood and what makes it special..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                />
              </div>

            </div>
          </section>

          {/* Location */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">

            <SectionTitle
              title="Location"
              description="Where can travelers find your property?"
              icon={<MapPin size={20} />}
            />

            <div className="mt-6 grid gap-5 md:grid-cols-2">

              <Input
                label="City *"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Lucknow"
              />

              <Input
                label="State *"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Uttar Pradesh"
              />

              <div className="md:col-span-2">
                <Input
                  label="Full Address *"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Complete property address"
                />
              </div>

              <Input
                label="Latitude"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                placeholder="26.8467"
              />

              <Input
                label="Longitude"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                placeholder="80.9462"
              />

            </div>

          </section>

          {/* Property Details */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">

            <SectionTitle
              title="Property Details"
              description="Help travelers understand your space."
            />

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <Input
                label="Price / Night *"
                name="pricePerNight"
                type="number"
                value={formData.pricePerNight}
                onChange={handleChange}
                placeholder="2000"
              />

              <Input
                label="Maximum Guests *"
                name="maxGuests"
                type="number"
                value={formData.maxGuests}
                onChange={handleChange}
                placeholder="4"
              />

              <Input
                label="Bedrooms *"
                name="bedrooms"
                type="number"
                value={formData.bedrooms}
                onChange={handleChange}
                placeholder="2"
              />

              <Input
                label="Bathrooms *"
                name="bathrooms"
                type="number"
                value={formData.bathrooms}
                onChange={handleChange}
                placeholder="2"
              />

            </div>

          </section>

          {/* Amenities */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">

            <SectionTitle
              title="Amenities"
              description="Select everything available at your property."
            />

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">

              {AMENITIES.map((amenity) => {
                const selected =
                  formData.amenities.includes(
                    amenity
                  );

                return (
                  <button
                    type="button"
                    key={amenity}
                    onClick={() =>
                      toggleAmenity(amenity)
                    }
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      selected
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {amenity}
                  </button>
                );
              })}

            </div>

          </section>

          {/* Images */}
          <section className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8">

            <SectionTitle
              title="Property Images"
              description="For now, add image URLs. We will add direct image uploads later."
              icon={<Image size={20} />}
            />

            <div className="mt-6 space-y-4">

              {formData.images.map(
                (image, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >

                    <input
                      type="url"
                      value={image}
                      onChange={(e) =>
                        updateImage(
                          index,
                          e.target.value
                        )
                      }
                      placeholder="https://example.com/property-image.jpg"
                      className="flex-1 rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeImageField(index)
                      }
                      className="rounded-xl border border-gray-200 px-4 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                )
              )}

              <button
                type="button"
                onClick={addImageField}
                className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
              >
                <Plus size={17} />
                Add another image
              </button>

            </div>

          </section>

          {/* Verification Notice */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">

            <h3 className="font-bold text-amber-900">
              Important: Verification Required
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-800">
              After submitting your property, it will remain hidden
              from travelers until the Atithi team completes the
              verification process.
            </p>

          </div>

          {/* Submit */}
          <div className="flex justify-end">

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Submitting..."
                : "Submit for Verification"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

function Input({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
      />
    </div>
  );
}

function SectionTitle({
  title,
  description,
  icon,
}) {
  return (
    <div className="flex items-start gap-3">

      {icon && (
        <div className="mt-1 text-emerald-600">
          {icon}
        </div>
      )}

      <div>
        <h2 className="text-xl font-bold text-gray-900">
          {title}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>
      </div>

    </div>
  );
}

export default AddHomestay;