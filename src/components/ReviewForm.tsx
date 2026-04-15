import { useState } from "react";
import { db } from "@/lib/firebase";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { toast } from "sonner";

const ReviewForm = ({ vendorId, bookingId, userId }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!comment) {
      toast.error("Please write a review ❌");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "reviews"), {
        vendorId,
        bookingId,
        userId,
        rating,
        comment,
        createdAt: Timestamp.now(),
      });

      toast.success("Review submitted ⭐");

      // 🔥 form hide
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 AFTER SUBMIT
  if (submitted) {
    return (
      <div className="p-4 border rounded-lg mt-3 bg-green-50 text-green-700">
        ✅ Review Submitted
      </div>
    );
  }

  return (
    <div
      className="border p-4 rounded-lg mt-3"
      onClick={(e) => e.stopPropagation()} // 🔥 FIX: card collapse issue
    >
      <h3 className="font-semibold mb-2">Give Review</h3>

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        onClick={(e) => e.stopPropagation()}
        className="border p-2 mb-2 w-full"
      >
        {[5, 4, 3, 2, 1].map((r) => (
          <option key={r} value={r}>
            {r} Star
          </option>
        ))}
      </select>

      <textarea
        placeholder="Write your experience..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        onClick={(e) => e.stopPropagation()}
        className="border p-2 w-full mb-2"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </div>
  );
};

export default ReviewForm;
