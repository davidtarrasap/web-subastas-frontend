"use client";
import { useEffect, useState } from "react";
import { useApiManager } from "@/hooks/useApiManager";

export default function CommentsList({ auctionId }) {
  const { get } = useApiManager();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    get(`api/auctions/${auctionId}/comments/`)
      .then(setComments)
      .catch(console.error);
  }, [auctionId, get]);

  return (
    <ul>
      {comments.map((c) => (
        <li key={c.id}>
          <strong>{c.user}</strong>
          <em> — {new Date(c.created_at).toLocaleString()}</em>
          <h4>{c.title}</h4>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  );
}
