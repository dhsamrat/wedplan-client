
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useSession, authClient } from "@/lib/auth-client";
// import {
//   UserRound,
//   Mail,
//   ShieldCheck,
//   Save,
//   Loader2,
//   Heart,
//   ArrowLeft,
//   ShieldAlert,
//   Camera,
// } from "lucide-react";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export default function VendorProfilePage() {
//   const { data: session, isPending } = useSession();

//   const [accessLoading, setAccessLoading] = useState(true);
//   const [isBlocked, setIsBlocked] = useState(false);
//   const [accessError, setAccessError] = useState("");

//   useEffect(() => {
//     if (isPending || !session) return;
//     if (session.user.role !== "vendor") return;

//     let cancelled = false;

//     const verifyAccess = async () => {
//       try {
//         const response = await fetch(
//           `${API_URL.replace(/\/$/, "")}/api/services/my-services`,
//           { credentials: "include" }
//         );

//         const data = await response.json();

//         if (cancelled) return;

//         if (
//           response.status === 403 &&
//           /blocked/i.test(data.message || "")
//         ) {
//           setIsBlocked(true);
//           return;
//         }

//         if (response.status === 401) {
//           setAccessError("Please sign in again to continue.");
//           return;
//         }

//         if (!response.ok) {
//           setAccessError(
//             data.message || "Unable to verify your account access."
//           );
//         }
//       } catch {
//         if (!cancelled) {
//           setAccessError("Unable to connect to the server.");
//         }
//       } finally {
//         if (!cancelled) {
//           setAccessLoading(false);
//         }
//       }
//     };

//     void verifyAccess();

//     return () => {
//       cancelled = true;
//     };
//   }, [session, isPending]);

//   if (isPending || accessLoading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <Loader2
//             className="mx-auto animate-spin text-rose-500"
//             size={36}
//           />
//           <p className="mt-3 text-sm text-gray-500">
//             Verifying account access...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!session || session.user.role !== "vendor") {
//     return (
//       <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 px-4">
//         <ShieldAlert className="text-rose-500" size={42} />
//         <h2 className="text-xl font-bold text-gray-800">
//           Access Denied
//         </h2>
//         <p className="text-gray-500">
//           Please sign in with a vendor account.
//         </p>
//         <Link
//           href="/sign-in"
//           className="rounded-lg bg-rose-500 px-5 py-2 text-white"
//         >
//           Sign In
//         </Link>
//       </div>
//     );
//   }

//   if (isBlocked) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
//         <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
//           <ShieldAlert className="mx-auto text-red-500" size={48} />
//           <h1 className="mt-4 text-2xl font-bold text-gray-900">
//             Account Blocked
//           </h1>
//           <p className="mt-3 text-gray-600">
//             Your account has been blocked. Please contact support for assistance.
//           </p>
//           <Link
//             href="/"
//             className="mt-6 inline-block rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
//           >
//             Back to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   if (accessError) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
//         <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
//           <ShieldAlert className="mx-auto text-amber-500" size={42} />
//           <h1 className="mt-4 text-xl font-bold text-gray-900">
//             Access Verification Failed
//           </h1>
//           <p className="mt-2 text-gray-500">{accessError}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="mt-6 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <VendorProfileForm
//       key={session.user.id}
//       initialName={session.user.name || ""}
//       initialImage={session.user.image || ""}
//       email={session.user.email}
//     />
//   );
// }

// function VendorProfileForm({
//   initialName,
//   initialImage,
//   email,
// }: {
//   initialName: string;
//   initialImage: string;
//   email: string;
// }) {
//   const [name, setName] = useState(initialName);
//   const [image, setImage] = useState(initialImage);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState(initialImage);

//   const [saving, setSaving] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (!selectedFile) {
//       setPreview(image);
//       return;
//     }

//     const objectUrl = URL.createObjectURL(selectedFile);
//     setPreview(objectUrl);

//     return () => URL.revokeObjectURL(objectUrl);
//   }, [selectedFile, image]);

//   const handleImageChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     setSuccess("");
//     setError("");

//     if (!file.type.startsWith("image/")) {
//       setError("Please select a valid image.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Image size must be less than 5MB.");
//       e.target.value = "";
//       return;
//     }

//     setSelectedFile(file);
//   };

//   const handleUpdate = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     setSuccess("");
//     setError("");

//     if (!name.trim()) {
//       setError("Please enter your full name.");
//       return;
//     }

//     try {
//       setSaving(true);

//       let imageUrl = image;

//       if (selectedFile) {
//         const formData = new FormData();
//         formData.append("image", selectedFile);

//         const uploadResponse = await fetch(
//           `${API_URL.replace(/\/$/, "")}/api/uploads/image`,
//           {
//             method: "POST",
//             credentials: "include",
//             body: formData,
//           }
//         );

//         const uploadData = await uploadResponse.json();

//         if (!uploadResponse.ok || !uploadData.success || !uploadData.imageUrl) {
//           throw new Error(
//             uploadData.message || "Image upload failed."
//           );
//         }

//         imageUrl = uploadData.imageUrl;
//       }

//       const result = await authClient.updateUser({
//         name: name.trim(),
//         image: imageUrl,
//       });

//       if (result.error) {
//         throw new Error(
//           result.error.message || "Profile update failed."
//         );
//       }

//       setImage(imageUrl);
//       setSelectedFile(null);
//       setSuccess("Your profile has been updated successfully.");
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-10">
//       <div className="mx-auto max-w-3xl">
//         <Link
//           href="/vendor/dashboard"
//           className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-500"
//         >
//           <ArrowLeft size={17} />
//           Back to Dashboard
//         </Link>

//         <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
//           <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-8 text-white sm:px-8">
//             <div className="mb-3 flex items-center gap-2">
//               <Heart size={19} />
//               <span className="text-sm font-medium">
//                 WedPlan Vendor Account
//               </span>
//             </div>

//             <h1 className="text-2xl font-bold sm:text-3xl">
//               Profile Settings
//             </h1>

//             <p className="mt-2 text-sm text-rose-50">
//               Manage your personal account information.
//             </p>
//           </div>

//           <form
//             onSubmit={handleUpdate}
//             className="space-y-6 p-6 sm:p-8"
//           >
//             {/* Profile Image */}
//             <div className="flex flex-col items-center gap-4 rounded-xl bg-rose-50 p-6 sm:flex-row">
//               <div className="relative h-24 w-24 shrink-0">
//                 {preview ? (
//                   <Image
//                     src={preview}
//                     alt="Vendor profile"
//                     fill
//                     unoptimized
//                     className="rounded-full border-4 border-white object-cover shadow-sm"
//                   />
//                 ) : (
//                   <div className="flex h-full w-full items-center justify-center rounded-full bg-rose-100 text-rose-600">
//                     <UserRound size={42} />
//                   </div>
//                 )}
//               </div>

//               <div className="text-center sm:text-left">
//                 <h2 className="font-bold text-gray-900">
//                   {name || "Vendor"}
//                 </h2>
//                 <p className="text-sm text-gray-500">
//                   Vendor Account
//                 </p>

//                 <label
//                   htmlFor="profileImage"
//                   className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
//                 >
//                   <Camera size={17} />
//                   Change Photo
//                 </label>

//                 <input
//                   id="profileImage"
//                   type="file"
//                   accept="image/png,image/jpeg,image/webp"
//                   onChange={handleImageChange}
//                   className="hidden"
//                 />

//                 <p className="mt-2 text-xs text-gray-400">
//                   JPG, PNG or WEBP. Maximum 5MB.
//                 </p>
//               </div>
//             </div>

//             {success && (
//               <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
//                 {success}
//               </div>
//             )}

//             {error && (
//               <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
//                 {error}
//               </div>
//             )}

//             {/* Full Name */}
//             <div>
//               <label
//                 htmlFor="name"
//                 className="mb-2 block text-sm font-semibold text-gray-700"
//               >
//                 Full Name
//               </label>

//               <div className="relative">
//                 <UserRound
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={19}
//                 />

//                 <input
//                   id="name"
//                   type="text"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="Enter your full name"
//                   className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-gray-800 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div>
//               <label
//                 htmlFor="email"
//                 className="mb-2 block text-sm font-semibold text-gray-700"
//               >
//                 Email Address
//               </label>

//               <div className="relative">
//                 <Mail
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={19}
//                 />

//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   readOnly
//                   className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500"
//                 />
//               </div>

//               <p className="mt-1 text-xs text-gray-400">
//                 Email address cannot be changed here.
//               </p>
//             </div>

//             {/* Role */}
//             <div>
//               <label
//                 htmlFor="role"
//                 className="mb-2 block text-sm font-semibold text-gray-700"
//               >
//                 Account Role
//               </label>

//               <div className="relative">
//                 <ShieldCheck
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   size={19}
//                 />

//                 <input
//                   id="role"
//                   type="text"
//                   value="Vendor"
//                   readOnly
//                   className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500"
//                 />
//               </div>

//               <p className="mt-1 text-xs text-gray-400">
//                 Account role cannot be changed.
//               </p>
//             </div>

//             <div className="border-t border-gray-100 pt-5">
//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
//               >
//                 {saving ? (
//                   <>
//                     <Loader2 size={18} className="animate-spin" />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <Save size={18} />
//                     Save Changes
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }




"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession, authClient } from "@/lib/auth-client";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Save,
  Loader2,
  Heart,
  ArrowLeft,
  ShieldAlert,
  Camera,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface AccessResult {
  userId: string;
  blocked: boolean;
  error: string;
}

export default function VendorProfilePage() {
  const { data: session, isPending } = useSession();

  const userId = session?.user?.id;
  const isVendor = session?.user?.role === "vendor";

  const [accessResult, setAccessResult] =
    useState<AccessResult | null>(null);

  const accessLoading =
    isPending ||
    (Boolean(userId) &&
      isVendor &&
      accessResult?.userId !== userId);

  const isBlocked =
    accessResult !== null &&
    accessResult.userId === userId &&
    accessResult.blocked;

  const accessError =
    accessResult !== null &&
    accessResult.userId === userId
      ? accessResult.error
      : "";

  useEffect(() => {
    if (isPending || !userId || !isVendor) return;

    let cancelled = false;

    const verifyAccess = async () => {
      try {
        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/services/my-services`,
          { credentials: "include" }
        );

        let data: { message?: string } = {};

        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (cancelled) return;

        if (
          response.status === 403 &&
          /blocked/i.test(data.message || "")
        ) {
          setAccessResult({
            userId,
            blocked: true,
            error: "",
          });
          return;
        }

        if (response.status === 401) {
          setAccessResult({
            userId,
            blocked: false,
            error: "Please sign in again to continue.",
          });
          return;
        }

        if (!response.ok) {
          setAccessResult({
            userId,
            blocked: false,
            error:
              data.message ||
              "Unable to verify your account access.",
          });
          return;
        }

        setAccessResult({
          userId,
          blocked: false,
          error: "",
        });
      } catch {
        if (!cancelled) {
          setAccessResult({
            userId,
            blocked: false,
            error: "Unable to connect to the server.",
          });
        }
      }
    };

    void verifyAccess();

    return () => {
      cancelled = true;
    };
  }, [isPending, userId, isVendor]);

  if (accessLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2
            className="mx-auto animate-spin text-rose-500"
            size={36}
          />
          <p className="mt-3 text-sm text-gray-500">
            Verifying account access...
          </p>
        </div>
      </div>
    );
  }

  if (!session || !isVendor) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50 px-4">
        <ShieldAlert className="text-rose-500" size={42} />

        <h2 className="text-xl font-bold text-gray-800">
          Access Denied
        </h2>

        <p className="text-gray-500">
          Please sign in with a vendor account.
        </p>

        <Link
          href="/sign-in"
          className="rounded-lg bg-rose-500 px-5 py-2 text-white"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (isBlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto text-red-500" size={48} />

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Account Blocked
          </h1>

          <p className="mt-3 text-gray-600">
            Your account has been blocked. Please contact support for assistance.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (accessError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto text-amber-500" size={42} />

          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Access Verification Failed
          </h1>

          <p className="mt-2 text-gray-500">{accessError}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <VendorProfileForm
      key={session.user.id}
      initialName={session.user.name || ""}
      initialImage={session.user.image || ""}
      email={session.user.email}
    />
  );
}

function VendorProfileForm({
  initialName,
  initialImage,
  email,
}: {
  initialName: string;
  initialImage: string;
  email: string;
}) {
  const [name, setName] = useState(initialName);
  const [image, setImage] = useState(initialImage);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Generate image preview without effect-based state updates.
  const preview = useMemo(() => {
    if (!selectedFile) return image;

    return URL.createObjectURL(selectedFile);
  }, [selectedFile, image]);

  // Clean up generated object URL.
  useEffect(() => {
    if (!selectedFile) return;

    return () => {
      URL.revokeObjectURL(preview);
    };
  }, [selectedFile, preview]);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setSuccess("");
    setError("");

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      setError("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleUpdate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setSaving(true);

      let imageUrl = image;

      if (selectedFile) {
        const formData = new FormData();
        formData.append("image", selectedFile);

        const uploadResponse = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/uploads/image`,
          {
            method: "POST",
            credentials: "include",
            body: formData,
          }
        );

        const uploadData = await uploadResponse.json();

        if (
          !uploadResponse.ok ||
          !uploadData.success ||
          !uploadData.imageUrl
        ) {
          throw new Error(
            uploadData.message || "Image upload failed."
          );
        }

        imageUrl = uploadData.imageUrl;
      }

      const result = await authClient.updateUser({
        name: name.trim(),
        image: imageUrl,
      });

      if (result.error) {
        throw new Error(
          result.error.message || "Profile update failed."
        );
      }

      setImage(imageUrl);
      setSelectedFile(null);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/vendor/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-500"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="bg-linear-to-r from-rose-500 to-pink-500 px-6 py-8 text-white sm:px-8">
            <div className="mb-3 flex items-center gap-2">
              <Heart size={19} />
              <span className="text-sm font-medium">
                WedPlan Vendor Account
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Profile Settings
            </h1>

            <p className="mt-2 text-sm text-rose-50">
              Manage your personal account information.
            </p>
          </div>

          <form
            onSubmit={handleUpdate}
            className="space-y-6 p-6 sm:p-8"
          >
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-4 rounded-xl bg-rose-50 p-6 sm:flex-row">
              <div className="relative h-24 w-24 shrink-0">
                {preview ? (
                  <Image
                    src={preview}
                    alt="Vendor profile"
                    fill
                    unoptimized
                    className="rounded-full border-4 border-white object-cover shadow-sm"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-rose-100 text-rose-600">
                    <UserRound size={42} />
                  </div>
                )}
              </div>

              <div className="text-center sm:text-left">
                <h2 className="font-bold text-gray-900">
                  {name || "Vendor"}
                </h2>

                <p className="text-sm text-gray-500">
                  Vendor Account
                </p>

                <label
                  htmlFor="profileImage"
                  className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
                >
                  <Camera size={17} />
                  Change Photo
                </label>

                <input
                  id="profileImage"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />

                <p className="mt-2 text-xs text-gray-400">
                  JPG, PNG or WEBP. Maximum 5MB.
                </p>
              </div>
            </div>

            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-gray-800 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  readOnly
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500"
                />
              </div>

              <p className="mt-1 text-xs text-gray-400">
                Email address cannot be changed here.
              </p>
            </div>

            {/* Role */}
            <div>
              <label
                htmlFor="role"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Account Role
              </label>

              <div className="relative">
                <ShieldCheck
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="role"
                  type="text"
                  value="Vendor"
                  readOnly
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500"
                />
              </div>

              <p className="mt-1 text-xs text-gray-400">
                Account role cannot be changed.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {saving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
