import React, { useEffect, useState } from "react";
import Left from "./Left";
import { Button, TextField } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const AdminQueryReply = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [to, setTo] = useState("");
  const [sub, setSub] = useState("");
  const [mailBody, setMailBody] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchQuery = async () => {
      try {
        const res = await fetch(`/api/userquerydata/${id}`);
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch query");
        }

        setTo(data.QueryEmail);
      } catch (error) {
        toast.error(error.message);
      }
    };

    fetchQuery();
  }, [id]);

  const handleForm = async (e) => {
    e.preventDefault();

    if (!sub || !mailBody) {
      toast.error("Subject & Body required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`/api/usermailreply/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, sub, mailBody }),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.message || "Mail failed");
      }

      toast.success("Mail Sent ✅");
      navigate("/adminquery");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 w-auto mt-5">
      <Left />

      <div className="w-11/12">
        <h1 className="text-4xl font-bold text-sky-600 my-4">Reply 📧</h1>

        <form onSubmit={handleForm}>
          <TextField fullWidth label="To" sx={{ mb: 2 }} value={to} disabled />

          <TextField
            fullWidth
            label="From"
            sx={{ mb: 2 }}
            value="itsavinash0@gmail.com"
            disabled
          />

          <TextField
            fullWidth
            label="Subject"
            sx={{ mb: 2 }}
            value={sub}
            onChange={(e) => setSub(e.target.value)}
          />

          <TextField
            fullWidth
            label="Body"
            multiline
            rows={5}
            sx={{ mb: 2 }}
            value={mailBody}
            onChange={(e) => setMailBody(e.target.value)}
          />

          <Button type="submit" variant="outlined" color="error" disabled={loading}>
            {loading ? "Sending..." : "Reply"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminQueryReply;