"use client";
import { UploadIcon } from "@/assets/icons";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";

export function UploadPhotoForm() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function fetchPhoto() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data, error } = await supabase.from('profiles').select('photo_url').eq('id', user.id).single();
      if (!error && data?.photo_url) {
        const { data: publicUrl } = supabase.storage.from('profile-photos').getPublicUrl(data.photo_url);
        setPhotoUrl(publicUrl.publicUrl);
      }
    }
    fetchPhoto();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAlert(null);
    setLoading(true);
    const file = fileInputRef.current?.files?.[0];
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not logged in');
      let uploadedPath = null;
      if (file) {
        const filePath = `${user.id}/${Date.now()}_${file.name}`;
        const { error: uploadError } = await supabase.storage.from('profile-photos').upload(filePath, file, { upsert: true });
        if (uploadError) throw uploadError;
        uploadedPath = filePath;
        // Update profile
        const { error: updateError } = await supabase.from('profiles').update({ photo_url: uploadedPath }).eq('id', user.id);
        if (updateError) throw updateError;
        const { data: publicUrl } = supabase.storage.from('profile-photos').getPublicUrl(uploadedPath);
        setPhotoUrl(publicUrl.publicUrl);
        setPreview(null);
      }
      setAlert({ type: 'success', message: 'Foto profil berhasil diupdate!' });
    } catch (err: any) {
      setAlert({ type: 'error', message: err.message || 'Gagal upload foto.' });
    } finally {
      setLoading(false);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  }

  return (
    <ShowcaseSection title="Your Photo" className="!p-7">
      <form onSubmit={handleSubmit}>
        {alert && (
          <div className={`rounded p-3 mb-2 text-sm ${alert.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{alert.message}</div>
        )}
        <div className="mb-4 flex items-center gap-3">
          <Image
            src={preview || photoUrl || "/images/user/user-03.png"}
            width={55}
            height={55}
            alt="User"
            className="size-14 rounded-full object-cover"
            quality={90}
          />
          <div>
            <span className="mb-1.5 font-medium text-dark dark:text-white">
              Edit your photo
            </span>
            <span className="flex gap-3">
              {/* Optional: Implement delete photo if needed */}
            </span>
          </div>
        </div>
        <div className="relative mb-5.5 block w-full rounded-xl border border-dashed border-gray-4 bg-gray-2 hover:border-primary dark:border-dark-3 dark:bg-dark-2 dark:hover:border-primary">
          <input
            type="file"
            name="profilePhoto"
            id="profilePhoto"
            accept="image/png, image/jpg, image/jpeg"
            hidden
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          <label
            htmlFor="profilePhoto"
            className="flex cursor-pointer flex-col items-center justify-center p-4 sm:py-7.5"
          >
            <div className="flex size-13.5 items-center justify-center rounded-full border border-stroke bg-white dark:border-dark-3 dark:bg-gray-dark">
              <UploadIcon />
            </div>
            <p className="mt-2.5 text-body-sm font-medium">
              <span className="text-primary">Click to upload</span> or drag and drop
            </p>
            <p className="mt-1 text-body-xs">
              SVG, PNG, JPG or GIF (max, 800 X 800px)
            </p>
          </label>
        </div>
        <div className="flex justify-end gap-3">
          <button
            className="flex justify-center rounded-lg border border-stroke px-6 py-[7px] font-medium text-dark hover:shadow-1 dark:border-dark-3 dark:text-white"
            type="button"
            disabled={loading}
            onClick={() => { setPreview(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
          >
            Cancel
          </button>
          <button
            className="flex items-center justify-center rounded-lg bg-primary px-6 py-[7px] font-medium text-gray-2 hover:bg-opacity-90"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Menyimpan...' : 'Save'}
          </button>
        </div>
      </form>
    </ShowcaseSection>
  );
}
