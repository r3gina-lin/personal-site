export type Book = {
  title: string;
  author: string;
  note: string;
  favorite?: boolean;
};

/** Reading list. Favorites are marked in the list. */
export const books: Book[] = [
  {
    title: "The Timeless Way of Building",
    author: "Christopher Alexander",
    note: "On patterns that feel inevitable once you see them.",
    favorite: true,
  },
  {
    title: "Seeing Like a State",
    author: "James C. Scott",
    note: "What gets lost when a system insists on being legible.",
    favorite: true,
  },
  {
    title: "Working in Public",
    author: "Nadia Eghbal",
    note: "Maintenance, attention, and the quiet labor behind open work.",
  },
  {
    title: "The Beginning of Infinity",
    author: "David Deutsch",
    note: "Explanations, optimism, and the refusal of final answers.",
    favorite: true,
  },
  {
    title: "How Buildings Learn",
    author: "Stewart Brand",
    note: "Time as a design material.",
  },
  {
    title: "The Craftsman",
    author: "Richard Sennett",
    note: "Skill as a moral practice, not only a technique.",
  },
  {
    title: "Impro",
    author: "Keith Johnstone",
    note: "Status, spontaneity, and paying attention in a room.",
  },
  {
    title: "A Pattern Language",
    author: "Christopher Alexander et al.",
    note: "A catalog of solutions that stay close to use.",
  },
];
