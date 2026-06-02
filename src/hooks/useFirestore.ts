"use client";

import { useState, useEffect } from "react";
import {
  collection,
  query,
  onSnapshot,
  QueryConstraint,
  DocumentData,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  getDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// ─── useCollection ────────────────────────────────────────────────────────────
export function useCollection<T = DocumentData>(
  collectionName: string,
  constraints: QueryConstraint[] = []
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") { setLoading(false); return; }

    let q;
    try {
      q = query(collection(db, collectionName), ...constraints);
    } catch {
      setError("Firebase not configured");
      setLoading(false);
      return;
    }

    const unsub = onSnapshot(
      q,
      (snap) => {
        setData(snap.docs.map((d) => ({ id: d.id, ...d.data() } as T)));
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsub;
  }, [collectionName]); // eslint-disable-line

  return { data, loading, error };
}

// ─── useDocument ─────────────────────────────────────────────────────────────
export function useDocument<T = DocumentData>(collectionName: string, id: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || typeof window === "undefined") { setLoading(false); return; }

    const fetchDoc = async () => {
      try {
        const snap = await getDoc(doc(db, collectionName, id));
        if (snap.exists()) {
          setData({ id: snap.id, ...snap.data() } as T);
        } else {
          setError("Document not found");
        }
      } catch (err: unknown) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoc();
  }, [collectionName, id]);

  return { data, loading, error };
}

// ─── CRUD helpers ─────────────────────────────────────────────────────────────
export async function addDocument(collectionName: string, data: DocumentData) {
  return addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateDocument(collectionName: string, id: string, data: Partial<DocumentData>) {
  return updateDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteDocument(collectionName: string, id: string) {
  return deleteDoc(doc(db, collectionName, id));
}
