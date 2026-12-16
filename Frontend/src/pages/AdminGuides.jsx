import {
  useEffect,
  useState,
} from "react";

import {
  Plus,
  Trash2,
  Save,
} from "lucide-react";

import {
  createGuide,
  getPublishedGuides,
  deleteGuide,
} from "../services/guideApi.js";

function AdminGuides() {
  const [guides, setGuides] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [form, setForm] =
    useState({
      destination: "",
      city: "",
      state: "",
      title: "",
      subtitle: "",
      introduction: "",
      coverImage: "",
      estimatedDurationHours: 4,
      isPublished: true,
    });

  const [places, setPlaces] =
    useState([]);

  useEffect(() => {
    loadGuides();
  }, []);

  const loadGuides =
    async () => {
      try {
        const response =
          await getPublishedGuides();

        setGuides(
          response.guides || []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  const updateForm =
    (field, value) => {
      setForm(
        (previous) => ({
          ...previous,
          [field]: value,
        })
      );
    };

  const addPlace = () => {
    setPlaces(
      (previous) => [
        ...previous,
        {
          name: "",
          category: "see",
          shortDescription: "",
          story: "",
          whatToDo: [""],
          nextStop: "",
          address: "",
          images: [""],
          estimatedTimeMinutes: 60,
          bestTime: "",
          entryFee: 0,
          mood: [],
          tags: [],
          order:
            previous.length,
        },
      ]
    );
  };

  const updatePlace =
    (
      index,
      field,
      value
    ) => {
      setPlaces(
        (previous) =>
          previous.map(
            (
              place,
              placeIndex
            ) =>
              placeIndex ===
              index
                ? {
                    ...place,
                    [field]:
                      value,
                  }
                : place
          )
      );
    };

  const removePlace =
    (index) => {
      setPlaces(
        (previous) =>
          previous.filter(
            (
              _,
              placeIndex
            ) =>
              placeIndex !==
              index
          )
      );
    };

  const handleSubmit =
    async (event) => {
      event.preventDefault();

      setMessage("");

      try {
        setSaving(true);

        await createGuide({
          ...form,
          estimatedDurationHours:
            Number(
              form.estimatedDurationHours
            ),
          places,
        });

        setMessage(
          "Guide created successfully."
        );

        setForm({
          destination: "",
          city: "",
          state: "",
          title: "",
          subtitle: "",
          introduction: "",
          coverImage: "",
          estimatedDurationHours: 4,
          isPublished: true,
        });

        setPlaces([]);

        await loadGuides();
      } catch (error) {
        setMessage(
          error.response?.data
            ?.message ||
            "Failed to create guide."
        );
      } finally {
        setSaving(false);
      }
    };

  const handleDelete =
    async (id) => {
      const confirmed =
        window.confirm(
          "Delete this guide?"
        );

      if (!confirmed) {
        return;
      }

      try {
        await deleteGuide(id);

        await loadGuides();
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-6xl px-6 py-12">

        <div>

          <p className="text-sm font-semibold text-emerald-600">
            ADMIN
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Travel Guides
          </h1>

          <p className="mt-2 text-gray-500">
            Create and manage destination guides for Atithi travelers.
          </p>

        </div>

        {message && (
          <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
            {message}
          </div>
        )}

        {/* CREATE GUIDE */}

        <form
          onSubmit={
            handleSubmit
          }
          className="mt-8 rounded-3xl border border-gray-200 bg-white p-7"
        >

          <div className="flex items-center gap-2">

            <Plus
              size={20}
              className="text-emerald-600"
            />

            <h2 className="text-xl font-bold">
              Create Guide
            </h2>

          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">

            <Input
              label="Destination"
              value={
                form.destination
              }
              onChange={(value) =>
                updateForm(
                  "destination",
                  value
                )
              }
              placeholder="Ayodhya"
            />

            <Input
              label="City"
              value={form.city}
              onChange={(value) =>
                updateForm(
                  "city",
                  value
                )
              }
              placeholder="Ayodhya"
            />

            <Input
              label="State"
              value={form.state}
              onChange={(value) =>
                updateForm(
                  "state",
                  value
                )
              }
              placeholder="Uttar Pradesh"
            />

            <Input
              label="Title"
              value={form.title}
              onChange={(value) =>
                updateForm(
                  "title",
                  value
                )
              }
              placeholder="A Local Day in Ayodhya"
            />

            <Input
              label="Subtitle"
              value={
                form.subtitle
              }
              onChange={(value) =>
                updateForm(
                  "subtitle",
                  value
                )
              }
              placeholder="Temples, food and the river"
            />

            <Input
              label="Cover Image URL"
              value={
                form.coverImage
              }
              onChange={(value) =>
                updateForm(
                  "coverImage",
                  value
                )
              }
              placeholder="https://..."
            />

            <Input
              label="Duration (hours)"
              type="number"
              value={
                form.estimatedDurationHours
              }
              onChange={(value) =>
                updateForm(
                  "estimatedDurationHours",
                  value
                )
              }
              placeholder="4"
            />

          </div>

          <div className="mt-5">

            <label className="text-sm font-semibold text-gray-700">
              Introduction
            </label>

            <textarea
              value={
                form.introduction
              }
              onChange={(event) =>
                updateForm(
                  "introduction",
                  event.target.value
                )
              }
              rows={5}
              className="mt-2 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-emerald-500"
              placeholder="Write the story of the destination..."
              required
            />

          </div>

          {/* PLACES */}

          <div className="mt-10">

            <div className="flex items-center justify-between">

              <h3 className="text-lg font-bold">
                Guide Places
              </h3>

              <button
                type="button"
                onClick={
                  addPlace
                }
                className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700"
              >
                <Plus size={16} />
                Add Place
              </button>

            </div>

            <div className="mt-5 space-y-6">

              {places.map(
                (
                  place,
                  index
                ) => (
                  <PlaceForm
                    key={index}
                    place={
                      place
                    }
                    index={
                      index
                    }
                    updatePlace={
                      updatePlace
                    }
                    removePlace={
                      removePlace
                    }
                  />
                )
              )}

            </div>

          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-8 flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white disabled:opacity-50"
          >
            <Save size={18} />

            {saving
              ? "Creating..."
              : "Create Guide"}
          </button>

        </form>

        {/* EXISTING GUIDES */}

        <section className="mt-10">

          <h2 className="text-xl font-bold">
            Existing Guides
          </h2>

          {loading ? (
            <p className="mt-5 text-gray-500">
              Loading...
            </p>
          ) : (
            <div className="mt-5 space-y-3">

              {guides.map(
                (guide) => (
                  <div
                    key={
                      guide._id
                    }
                    className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5"
                  >

                    <div>

                      <p className="font-bold text-gray-900">
                        {
                          guide.destination
                        }
                      </p>

                      <p className="text-sm text-gray-500">
                        {
                          guide.title
                        }
                      </p>

                    </div>

                    <button
                      onClick={() =>
                        handleDelete(
                          guide._id
                        )
                      }
                      className="rounded-xl bg-red-50 p-3 text-red-600 hover:bg-red-100"
                    >
                      <Trash2
                        size={18}
                      />
                    </button>

                  </div>
                )
              )}

            </div>
          )}

        </section>

      </div>
    </div>
  );
}

// =====================================================
// INPUT
// =====================================================

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div>

      <label className="text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        placeholder={
          placeholder
        }
        required
        className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
      />

    </div>
  );
}

// =====================================================
// PLACE FORM
// =====================================================

function PlaceForm({
  place,
  index,
  updatePlace,
  removePlace,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-stone-50 p-5">

      <div className="flex items-center justify-between">

        <h4 className="font-bold">
          Place {index + 1}
        </h4>

        <button
          type="button"
          onClick={() =>
            removePlace(index)
          }
          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={17} />
        </button>

      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">

        <Input
          label="Name"
          value={
            place.name
          }
          onChange={(value) =>
            updatePlace(
              index,
              "name",
              value
            )
          }
          placeholder="Ram Mandir"
        />

        <div>

          <label className="text-sm font-semibold text-gray-700">
            Category
          </label>

          <select
            value={
              place.category
            }
            onChange={(event) =>
              updatePlace(
                index,
                "category",
                event.target.value
              )
            }
            className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3"
          >
            <option value="see">
              See
            </option>

            <option value="eat">
              Eat
            </option>

            <option value="do">
              Do
            </option>
          </select>

        </div>

        <Input
          label="Short Description"
          value={
            place.shortDescription
          }
          onChange={(value) =>
            updatePlace(
              index,
              "shortDescription",
              value
            )
          }
          placeholder="A peaceful place..."
        />

        <Input
          label="Next Stop"
          value={
            place.nextStop
          }
          onChange={(value) =>
            updatePlace(
              index,
              "nextStop",
              value
            )
          }
          placeholder="Hanuman Garhi"
        />

        <Input
          label="Address"
          value={
            place.address
          }
          onChange={(value) =>
            updatePlace(
              index,
              "address",
              value
            )
          }
          placeholder="Ayodhya, Uttar Pradesh"
        />

        <Input
          label="Image URL"
          value={
            place.images?.[0] ||
            ""
          }
          onChange={(value) =>
            updatePlace(
              index,
              "images",
              [value]
            )
          }
          placeholder="https://..."
        />

        <Input
          label="Estimated Time (minutes)"
          type="number"
          value={
            place.estimatedTimeMinutes
          }
          onChange={(value) =>
            updatePlace(
              index,
              "estimatedTimeMinutes",
              Number(value)
            )
          }
          placeholder="60"
        />

        <Input
          label="Best Time"
          value={
            place.bestTime
          }
          onChange={(value) =>
            updatePlace(
              index,
              "bestTime",
              value
            )
          }
          placeholder="Early morning"
        />

      </div>

      <div className="mt-4">

        <label className="text-sm font-semibold text-gray-700">
          Story
        </label>

        <textarea
          value={
            place.story
          }
          onChange={(event) =>
            updatePlace(
              index,
              "story",
              event.target.value
            )
          }
          rows={4}
          required
          className="mt-2 w-full rounded-xl border border-gray-200 bg-white p-4 outline-none focus:border-emerald-500"
          placeholder="Tell the traveler the story behind this place..."
        />

      </div>

      <div className="mt-4">

        <label className="text-sm font-semibold text-gray-700">
          What To Do
        </label>

        <textarea
          value={
            place.whatToDo?.join(
              "\n"
            ) || ""
          }
          onChange={(event) =>
            updatePlace(
              index,
              "whatToDo",
              event.target.value
                .split("\n")
                .filter(
                  Boolean
                )
            )
          }
          rows={4}
          className="mt-2 w-full rounded-xl border border-gray-200 bg-white p-4 outline-none focus:border-emerald-500"
          placeholder={"Take a walk\nSpend 30 minutes here\nTry local food"}
        />

        <p className="mt-1 text-xs text-gray-400">
          Write one activity per line.
        </p>

      </div>

    </div>
  );
}

export default AdminGuides;