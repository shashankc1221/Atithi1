import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../src/config/db.js";
import Guide from "../src/models/Guide.js";

dotenv.config();

const seedGuide =
  async () => {
    try {
      await connectDB();

      const existing =
        await Guide.findOne({
          city: "Ayodhya",
          state: "Uttar Pradesh",
        });

      if (existing) {
        console.log(
          "Ayodhya guide already exists."
        );

        process.exit(0);
      }

      const guide =
        await Guide.create({
          destination:
            "Ayodhya",

          city:
            "Ayodhya",

          state:
            "Uttar Pradesh",

          country:
            "India",

          title:
            "A Local Day in Ayodhya",

          subtitle:
            "Sacred places, riverside moments and local flavors",

          introduction:
            "Start your Ayodhya experience slowly. Begin with the city's important spiritual landmarks, take time to walk through the older streets, enjoy local food and finish the day beside the Saryu. This guide is designed as a simple sequence so you always know what to explore next.",

          coverImage:
            "https://images.unsplash.com/photo-1609947017136-9daf32a0b6a9?auto=format&fit=crop&w=1600&q=80",

          estimatedDurationHours:
            6,

          isPublished:
            true,

          places: [
            {
              name:
                "Ram Mandir",

              category:
                "see",

              shortDescription:
                "Begin your day with one of Ayodhya's most important spiritual landmarks.",

              story:
                "The temple is closely connected with Ayodhya's religious and cultural identity and has become one of the city's defining destinations.",

              whatToDo: [
                "Arrive early to avoid the busiest period.",
                "Take time to observe the surrounding architecture.",
                "Keep the visit respectful and unhurried.",
              ],

              nextStop:
                "Hanuman Garhi",

              address:
                "Ayodhya, Uttar Pradesh",

              images: [
                "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80",
              ],

              estimatedTimeMinutes:
                90,

              bestTime:
                "Early morning",

              entryFee:
                0,

              mood: [
                "spiritual",
                "culture",
                "history",
              ],

              tags: [
                "temple",
                "culture",
                "spiritual",
              ],

              order: 1,
            },

            {
              name:
                "Hanuman Garhi",

              category:
                "see",

              shortDescription:
                "A historic temple destination known for its elevated setting and devotional atmosphere.",

              story:
                "Hanuman Garhi is one of the well-known religious landmarks of Ayodhya and is traditionally associated with Lord Hanuman.",

              whatToDo: [
                "Walk through the approach to the temple.",
                "Spend a few quiet minutes observing the surroundings.",
                "Continue towards the old city streets afterwards.",
              ],

              nextStop:
                "Local Ayodhya Food",

              address:
                "Hanuman Garhi, Ayodhya, Uttar Pradesh",

              images: [
                "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1000&q=80",
              ],

              estimatedTimeMinutes:
                60,

              bestTime:
                "Morning",

              entryFee:
                0,

              mood: [
                "spiritual",
                "culture",
                "history",
              ],

              tags: [
                "temple",
                "heritage",
              ],

              order: 2,
            },

            {
              name:
                "Local Ayodhya Food",

              category:
                "eat",

              shortDescription:
                "Take a break and explore familiar North Indian flavors through local eateries.",

              story:
                "Food is an important part of experiencing a destination. Instead of treating lunch as just a break, use it to discover the everyday side of the city.",

              whatToDo: [
                "Ask your host for a trusted local eatery.",
                "Try a traditional vegetarian meal.",
                "Keep some time for a local sweet or snack.",
              ],

              nextStop:
                "Saryu Ghat",

              address:
                "Ayodhya, Uttar Pradesh",

              images: [
                "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80",
              ],

              estimatedTimeMinutes:
                75,

              bestTime:
                "Afternoon",

              entryFee:
                0,

              mood: [
                "foodie",
                "relaxed",
              ],

              tags: [
                "food",
                "local",
                "vegetarian",
              ],

              order: 3,
            },

            {
              name:
                "Saryu Ghat",

              category:
                "do",

              shortDescription:
                "Slow down beside the river and experience a quieter side of Ayodhya.",

              story:
                "The Saryu is deeply connected with Ayodhya's cultural and spiritual identity. The riverfront offers a natural place to pause after exploring the city's landmarks.",

              whatToDo: [
                "Walk along the riverfront.",
                "Sit quietly and watch the river.",
                "If your schedule allows, stay for the evening atmosphere.",
              ],

              nextStop:
                "Evening Aarti",

              address:
                "Saryu Riverfront, Ayodhya, Uttar Pradesh",

              images: [
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",
              ],

              estimatedTimeMinutes:
                90,

              bestTime:
                "Evening",

              entryFee:
                0,

              mood: [
                "relaxed",
                "spiritual",
                "photography",
              ],

              tags: [
                "river",
                "sunset",
                "photography",
              ],

              order: 4,
            },
          ],
        });

      console.log(
        "Guide created:",
        guide.destination
      );

      process.exit(0);
    } catch (error) {
      console.error(
        "Guide seed failed:",
        error
      );

      process.exit(1);
    }
  };

seedGuide();