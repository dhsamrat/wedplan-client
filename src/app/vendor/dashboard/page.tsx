
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   LayoutDashboard,
//   BriefcaseBusiness,
//   CalendarCheck,
//   Crown,
//   Settings,
//   Plus,
//   ArrowUpRight,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   Heart,
//   Loader2,
//   ShieldAlert,
// } from "lucide-react";

// import { useSession } from "@/lib/auth-client";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// interface Service {
//   _id: string;
//   title: string;
//   status: string;
//   isActive: boolean;
// }

// interface Booking {
//   _id: string;
//   status: string;
//   eventDate?: string;
//   service?: { title?: string };
//   customer?: { name?: string };
// }

// interface Subscription {
//   plan: "free" | "premium";
//   expiresAt: string | null;
// }

// export default function VendorDashboardPage() {
//   const { data: session, isPending: sessionLoading } = useSession();

//   const [services, setServices] = useState<Service[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [subscription, setSubscription] = useState<Subscription>({
//     plan: "free",
//     expiresAt: null,
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [isBlocked, setIsBlocked] = useState(false);

//   useEffect(() => {
//     if (sessionLoading) return;

//     if (!session?.user?.id || session.user.role !== "vendor") {
//       setLoading(false);
//       return;
//     }

//     const fetchDashboardData = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const responses = await Promise.all([
//           fetch(`${API_URL}/api/services/my-services`, {
//             credentials: "include",
//           }),
//           fetch(`${API_URL}/api/bookings/vendor-requests`, {
//             credentials: "include",
//           }),
//           fetch(`${API_URL}/api/subscriptions/me`, {
//             credentials: "include",
//           }),
//         ]);

//         const data = await Promise.all(
//           responses.map(async (response) => ({
//             ok: response.ok,
//             status: response.status,
//             body: await response.json(),
//           }))
//         );

//         // Blocked account check across all protected APIs
//         const blockedResponse = data.find(
//           (item) =>
//             item.status === 403 &&
//             /blocked/i.test(item.body?.message || "")
//         );

//         if (blockedResponse) {
//           setIsBlocked(true);
//           setServices([]);
//           setBookings([]);
//           return;
//         }

//         const failedResponse = data.find((item) => !item.ok);

//         if (failedResponse) {
//           throw new Error(
//             failedResponse.body?.message ||
//               "Could not load dashboard information."
//           );
//         }

//         const [servicesData, bookingsData, subscriptionData] =
//           data.map((item) => item.body);

//         setServices(
//           Array.isArray(servicesData.services)
//             ? servicesData.services
//             : []
//         );

//         setBookings(
//           Array.isArray(bookingsData.bookings)
//             ? bookingsData.bookings
//             : []
//         );

//         setSubscription({
//           plan:
//             subscriptionData.subscription?.plan === "premium"
//               ? "premium"
//               : "free",
//           expiresAt:
//             subscriptionData.subscription?.expiresAt || null,
//         });
//       } catch (err) {
//         setError(
//           err instanceof Error
//             ? err.message
//             : "Something went wrong."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDashboardData();
//   }, [sessionLoading, session?.user?.id, session?.user?.role]);

//   if (sessionLoading || loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
//       </div>
//     );
//   }

//   if (!session || session.user.role !== "vendor") {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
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

//   // Do not render dashboard content for blocked vendors
//   if (isBlocked) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
//         <div className="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-10">
//           <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
//             <ShieldAlert className="h-9 w-9 text-red-500" />
//           </div>

//           <h1 className="text-2xl font-bold text-gray-900">
//             Account Blocked
//           </h1>

//           <p className="mt-4 leading-7 text-gray-600">
//             Your account has been blocked by the administrator.
//             You cannot access your vendor dashboard or manage
//             wedding services. Please contact the administrator
//             for assistance.
//           </p>

//           <Link
//             href="/"
//             className="mt-7 inline-flex items-center justify-center rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600"
//           >
//             Back to Home
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const isPremium = subscription.plan === "premium";
//   const totalServices = services.length;

//   const activeServices = services.filter(
//     (service) => service.isActive
//   ).length;

//   const pendingServices = services.filter(
//     (service) => service.status === "pending"
//   ).length;

//   const totalBookings = bookings.length;

//   const pendingBookings = bookings.filter(
//     (booking) => booking.status?.toLowerCase() === "pending"
//   ).length;

//   const acceptedBookings = bookings.filter(
//     (booking) => booking.status?.toLowerCase() === "accepted"
//   ).length;

//   const rejectedBookings = bookings.filter(
//     (booking) => booking.status?.toLowerCase() === "rejected"
//   ).length;

//   const FREE_PLAN_LIMIT = 3;
//   const hasReachedFreeLimit =
//     !isPremium && activeServices >= FREE_PLAN_LIMIT;

//   const formattedExpiry = subscription.expiresAt
//     ? new Date(subscription.expiresAt).toLocaleDateString()
//     : null;

//   const stats = [
//     {
//       title: "Total Services",
//       value: totalServices,
//       description: "Services created",
//       icon: BriefcaseBusiness,
//       color: "bg-blue-50 text-blue-600",
//     },
//     {
//       title: "Active Services",
//       value: activeServices,
//       description: "Currently active services",
//       icon: CheckCircle2,
//       color: "bg-green-50 text-green-600",
//     },
//     {
//       title: "Pending Services",
//       value: pendingServices,
//       description: "Waiting for admin approval",
//       icon: Clock,
//       color: "bg-amber-50 text-amber-600",
//     },
//     {
//       title: "Booking Requests",
//       value: totalBookings,
//       description: "Total booking requests",
//       icon: CalendarCheck,
//       color: "bg-purple-50 text-purple-600",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <p className="mb-2 flex items-center gap-2 text-sm font-medium text-rose-500">
//               <Heart size={16} />
//               WedPlan Vendor Panel
//             </p>

//             <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//               Welcome, {session.user.name || "Vendor"}!
//             </h1>

//             <p className="mt-2 text-gray-500">
//               Manage your wedding services and booking requests.
//             </p>
//           </div>

//           {hasReachedFreeLimit ? (
//             <Link
//               href="/vendor/dashboard/premium"
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-amber-600"
//             >
//               <Crown size={19} />
//               Upgrade to Premium
//             </Link>
//           ) : (
//             <Link
//               href="/vendor/dashboard/services/add"
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-rose-600"
//             >
//               <Plus size={19} />
//               Add New Service
//             </Link>
//           )}
//         </div>

//         {error && (
//           <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
//             {error}
//           </div>
//         )}

//         <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <div
//                 key={stat.title}
//                 className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium text-gray-500">
//                       {stat.title}
//                     </p>
//                     <h2 className="mt-2 text-3xl font-bold text-gray-900">
//                       {stat.value}
//                     </h2>
//                   </div>

//                   <div className={`rounded-xl p-3 ${stat.color}`}>
//                     <Icon size={23} />
//                   </div>
//                 </div>

//                 <p className="mt-3 text-xs text-gray-500">
//                   {stat.description}
//                 </p>
//               </div>
//             );
//           })}
//         </div>

//         <div className="grid gap-6 lg:grid-cols-3">
//           <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
//             <h2 className="mb-5 text-lg font-bold text-gray-900">
//               Quick Actions
//             </h2>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <Link
//                 href="/vendor/dashboard/services"
//                 className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
//               >
//                 <BriefcaseBusiness className="mb-3 text-rose-500" size={25} />
//                 <h3 className="font-semibold text-gray-900">Manage Services</h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   View and manage your services.
//                 </p>
//                 <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
//               </Link>

//               <Link
//                 href="/vendor/dashboard/booking-requests"
//                 className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
//               >
//                 <CalendarCheck className="mb-3 text-rose-500" size={25} />
//                 <h3 className="font-semibold text-gray-900">Manage Bookings</h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Review and respond to booking requests.
//                 </p>
//                 <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
//               </Link>

//               <Link
//                 href="/vendor/dashboard/premium"
//                 className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
//               >
//                 <Crown className="mb-3 text-amber-500" size={25} />
//                 <h3 className="font-semibold text-gray-900">Premium Plan</h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   {isPremium
//                     ? "View your premium membership."
//                     : "Explore premium membership."}
//                 </p>
//                 <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
//               </Link>

//               <Link
//                 href="/vendor/dashboard/profile"
//                 className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
//               >
//                 <Settings className="mb-3 text-rose-500" size={25} />
//                 <h3 className="font-semibold text-gray-900">Profile Settings</h3>
//                 <p className="mt-1 text-sm text-gray-500">
//                   Manage your account information.
//                 </p>
//                 <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
//               </Link>
//             </div>
//           </div>

//           <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
//             <h2 className="mb-5 text-lg font-bold text-gray-900">
//               Booking Summary
//             </h2>

//             <div className="space-y-5">
//               <div className="flex items-center justify-between">
//                 <span className="text-sm text-gray-500">Total Requests</span>
//                 <span className="font-bold text-gray-900">{totalBookings}</span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="flex items-center gap-2 text-sm text-gray-500">
//                   <Clock size={16} className="text-amber-500" />
//                   Pending
//                 </span>
//                 <span className="font-bold text-amber-600">{pendingBookings}</span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="flex items-center gap-2 text-sm text-gray-500">
//                   <CheckCircle2 size={16} className="text-green-500" />
//                   Accepted
//                 </span>
//                 <span className="font-bold text-green-600">{acceptedBookings}</span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="flex items-center gap-2 text-sm text-gray-500">
//                   <XCircle size={16} className="text-red-500" />
//                   Rejected
//                 </span>
//                 <span className="font-bold text-red-600">{rejectedBookings}</span>
//               </div>
//             </div>

//             <Link
//               href="/vendor/dashboard/booking-requests"
//               className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
//             >
//               View All Bookings
//               <ArrowUpRight size={17} />
//             </Link>
//           </div>
//         </div>

//         <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
//           <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
//             <h2 className="text-lg font-bold text-gray-900">
//               Recent Booking Requests
//             </h2>

//             <Link
//               href="/vendor/dashboard/booking-requests"
//               className="text-sm font-semibold text-rose-500 hover:text-rose-600"
//             >
//               View All
//             </Link>
//           </div>

//           {bookings.length === 0 ? (
//             <div className="py-10 text-center">
//               <CalendarCheck className="mx-auto mb-3 text-gray-300" size={35} />
//               <p className="font-medium text-gray-600">
//                 No booking requests yet
//               </p>
//               <p className="mt-1 text-sm text-gray-400">
//                 Your customer booking requests will appear here.
//               </p>
//             </div>
//           ) : (
//             <div className="space-y-3">
//               {bookings.slice(0, 5).map((booking) => (
//                 <div
//                   key={booking._id}
//                   className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
//                 >
//                   <div>
//                     <h3 className="font-semibold text-gray-800">
//                       {booking.service?.title || "Wedding Service"}
//                     </h3>
//                     <p className="mt-1 text-sm text-gray-500">
//                       Customer: {booking.customer?.name || "Customer"}
//                     </p>
//                     {booking.eventDate && (
//                       <p className="mt-1 text-xs text-gray-400">
//                         Event:{" "}
//                         {new Date(booking.eventDate).toLocaleDateString()}
//                       </p>
//                     )}
//                   </div>

//                   <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-600">
//                     {booking.status}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-rose-100 bg-gradient-to-r from-rose-50 to-pink-50 p-6 sm:flex-row sm:items-center">
//           <div>
//             <div className="mb-2 flex items-center gap-2">
//               <Crown className="text-amber-500" size={22} />
//               <h2 className="font-bold capitalize text-gray-900">
//                 {subscription.plan} Plan
//               </h2>
//               {isPremium && (
//                 <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
//                   PREMIUM
//                 </span>
//               )}
//             </div>

//             {isPremium ? (
//               <>
//                 <p className="text-sm text-gray-600">
//                   You have unlimited active services with Premium membership.
//                 </p>
//                 {formattedExpiry && (
//                   <p className="mt-2 text-sm font-semibold text-gray-700">
//                     Expires on: {formattedExpiry}
//                   </p>
//                 )}
//               </>
//             ) : (
//               <>
//                 <p className="text-sm text-gray-600">
//                   Free vendors can have up to 3 active services.
//                 </p>
//                 <p className="mt-1 text-sm font-semibold text-gray-700">
//                   Active services: {activeServices} / {FREE_PLAN_LIMIT}
//                 </p>

//                 <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white">
//                   <div
//                     className="h-full rounded-full bg-rose-500 transition-all"
//                     style={{
//                       width: `${Math.min(
//                         (activeServices / FREE_PLAN_LIMIT) * 100,
//                         100
//                       )}%`,
//                     }}
//                   />
//                 </div>

//                 {hasReachedFreeLimit && (
//                   <p className="mt-2 text-sm font-medium text-rose-600">
//                     You have reached your Free Plan service limit.
//                   </p>
//                 )}
//               </>
//             )}
//           </div>

//           <Link
//             href="/vendor/dashboard/premium"
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
//           >
//             <Crown size={17} />
//             {isPremium ? "View Membership" : "Explore Premium"}
//             <ArrowUpRight size={17} />
//           </Link>
//         </div>

//         <div className="mt-6 flex flex-wrap gap-3 text-sm">
//           <Link
//             href="/vendor/dashboard"
//             className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
//           >
//             <LayoutDashboard size={16} />
//             Overview
//           </Link>

//           <Link
//             href="/vendor/dashboard/services"
//             className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
//           >
//             <BriefcaseBusiness size={16} />
//             My Services
//           </Link>

//           <Link
//             href="/vendor/dashboard/booking-requests"
//             className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
//           >
//             <CalendarCheck size={16} />
//             Bookings
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarCheck,
  Crown,
  Settings,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  Heart,
  Loader2,
  ShieldAlert,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Service {
  _id: string;
  title: string;
  status: string;
  isActive: boolean;
}

interface Booking {
  _id: string;
  status: string;
  eventDate?: string;
  service?: { title?: string };
  customer?: { name?: string };
}

interface Subscription {
  plan: "free" | "premium";
  expiresAt: string | null;
}

export default function VendorDashboardPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [subscription, setSubscription] = useState<Subscription>({
    plan: "free",
    expiresAt: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);

  useEffect(() => {
    if (sessionLoading) return;

    if (!session?.user?.id || session.user.role !== "vendor") {
      return;
    }

    let isMounted = true;

    const fetchDashboardData = async () => {
      try {
        setError("");
        setIsBlocked(false);

        const responses = await Promise.all([
          fetch(`${API_URL}/api/services/my-services`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/bookings/vendor-requests`, {
            credentials: "include",
          }),
          fetch(`${API_URL}/api/subscriptions/me`, {
            credentials: "include",
          }),
        ]);

        const data = await Promise.all(
          responses.map(async (response) => {
            let body: Record<string, unknown> = {};

            try {
              body = await response.json();
            } catch {
              body = {};
            }

            return {
              ok: response.ok,
              status: response.status,
              body,
            };
          })
        );

        if (!isMounted) return;

        const blockedResponse = data.find(
          (item) =>
            item.status === 403 &&
            /blocked/i.test(
              String(item.body.message || "")
            )
        );

        if (blockedResponse) {
          setIsBlocked(true);
          setServices([]);
          setBookings([]);
          return;
        }

        const failedResponse = data.find((item) => !item.ok);

        if (failedResponse) {
          throw new Error(
            String(
              failedResponse.body.message ||
                "Could not load dashboard information."
            )
          );
        }

        const [servicesData, bookingsData, subscriptionData] =
          data.map((item) => item.body);

        const serviceBody = servicesData as {
          services?: Service[];
        };

        const bookingBody = bookingsData as {
          bookings?: Booking[];
        };

        const subscriptionBody = subscriptionData as {
          subscription?: {
            plan?: string;
            expiresAt?: string | null;
          };
        };

        setServices(
          Array.isArray(serviceBody.services)
            ? serviceBody.services
            : []
        );

        setBookings(
          Array.isArray(bookingBody.bookings)
            ? bookingBody.bookings
            : []
        );

        setSubscription({
          plan:
            subscriptionBody.subscription?.plan === "premium"
              ? "premium"
              : "free",
          expiresAt:
            subscriptionBody.subscription?.expiresAt || null,
        });
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void fetchDashboardData();

    return () => {
      isMounted = false;
    };
  }, [sessionLoading, session?.user?.id, session?.user?.role]);

  // Loading state
  if (
    sessionLoading ||
    (session?.user?.id &&
      session.user.role === "vendor" &&
      loading)
  ) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  // Access control
  if (!session || session.user.role !== "vendor") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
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

  // Blocked account
  if (isBlocked) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <ShieldAlert className="h-9 w-9 text-red-500" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Account Blocked
          </h1>

          <p className="mt-4 leading-7 text-gray-600">
            Your account has been blocked by the administrator.
            You cannot access your vendor dashboard or manage
            wedding services. Please contact the administrator
            for assistance.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isPremium = subscription.plan === "premium";

  const totalServices = services.length;

  const activeServices = services.filter(
    (service) => service.isActive
  ).length;

  const pendingServices = services.filter(
    (service) => service.status === "pending"
  ).length;

  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "pending"
  ).length;

  const acceptedBookings = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "accepted"
  ).length;

  const rejectedBookings = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "rejected"
  ).length;

  const FREE_PLAN_LIMIT = 3;

  const hasReachedFreeLimit =
    !isPremium && activeServices >= FREE_PLAN_LIMIT;

  const formattedExpiry = subscription.expiresAt
    ? new Date(subscription.expiresAt).toLocaleDateString()
    : null;

  const stats = [
    {
      title: "Total Services",
      value: totalServices,
      description: "Services created",
      icon: BriefcaseBusiness,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Active Services",
      value: activeServices,
      description: "Currently active services",
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending Services",
      value: pendingServices,
      description: "Waiting for admin approval",
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Booking Requests",
      value: totalBookings,
      description: "Total booking requests",
      icon: CalendarCheck,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-medium text-rose-500">
              <Heart size={16} />
              WedPlan Vendor Panel
            </p>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Welcome, {session.user.name || "Vendor"}!
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your wedding services and booking requests.
            </p>
          </div>

          {hasReachedFreeLimit ? (
            <Link
              href="/vendor/dashboard/premium"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-amber-600"
            >
              <Crown size={19} />
              Upgrade to Premium
            </Link>
          ) : (
            <Link
              href="/vendor/dashboard/services/add"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-rose-600"
            >
              <Plus size={19} />
              Add New Service
            </Link>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dashboard Content */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Quick Actions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="mb-5 text-lg font-bold text-gray-900">
              Quick Actions
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/vendor/dashboard/services"
                className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
              >
                <BriefcaseBusiness className="mb-3 text-rose-500" size={25} />
                <h3 className="font-semibold text-gray-900">
                  Manage Services
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  View and manage your services.
                </p>
                <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
              </Link>

              <Link
                href="/vendor/dashboard/booking-requests"
                className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
              >
                <CalendarCheck className="mb-3 text-rose-500" size={25} />
                <h3 className="font-semibold text-gray-900">
                  Manage Bookings
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Review and respond to booking requests.
                </p>
                <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
              </Link>

              <Link
                href="/vendor/dashboard/premium"
                className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
              >
                <Crown className="mb-3 text-amber-500" size={25} />
                <h3 className="font-semibold text-gray-900">
                  Premium Plan
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {isPremium
                    ? "View your premium membership."
                    : "Explore premium membership."}
                </p>
                <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
              </Link>

              <Link
                href="/vendor/dashboard/profile"
                className="group rounded-xl border border-gray-200 p-5 transition hover:border-rose-300 hover:bg-rose-50"
              >
                <Settings className="mb-3 text-rose-500" size={25} />
                <h3 className="font-semibold text-gray-900">
                  Profile Settings
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your account information.
                </p>
                <ArrowUpRight className="mt-4 text-gray-400 transition group-hover:text-rose-500" size={20} />
              </Link>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-gray-900">
              Booking Summary
            </h2>

            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Total Requests
                </span>
                <span className="font-bold text-gray-900">
                  {totalBookings}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={16} className="text-amber-500" />
                  Pending
                </span>
                <span className="font-bold text-amber-600">
                  {pendingBookings}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 size={16} className="text-green-500" />
                  Accepted
                </span>
                <span className="font-bold text-green-600">
                  {acceptedBookings}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-gray-500">
                  <XCircle size={16} className="text-red-500" />
                  Rejected
                </span>
                <span className="font-bold text-red-600">
                  {rejectedBookings}
                </span>
              </div>
            </div>

            <Link
              href="/vendor/dashboard/booking-requests"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
            >
              View All Bookings
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Recent Booking Requests */}
        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-gray-900">
              Recent Booking Requests
            </h2>

            <Link
              href="/vendor/dashboard/booking-requests"
              className="text-sm font-semibold text-rose-500 hover:text-rose-600"
            >
              View All
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="py-10 text-center">
              <CalendarCheck className="mx-auto mb-3 text-gray-300" size={35} />
              <p className="font-medium text-gray-600">
                No booking requests yet
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Your customer booking requests will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.slice(0, 5).map((booking) => (
                <div
                  key={booking._id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {booking.service?.title || "Wedding Service"}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Customer: {booking.customer?.name || "Customer"}
                    </p>

                    {booking.eventDate && (
                      <p className="mt-1 text-xs text-gray-400">
                        Event:{" "}
                        {new Date(booking.eventDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-600">
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Subscription */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-rose-100 bg-linear-to-r from-rose-50 to-pink-50 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Crown className="text-amber-500" size={22} />

              <h2 className="font-bold capitalize text-gray-900">
                {subscription.plan} Plan
              </h2>

              {isPremium && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                  PREMIUM
                </span>
              )}
            </div>

            {isPremium ? (
              <>
                <p className="text-sm text-gray-600">
                  You have unlimited active services with Premium membership.
                </p>

                {formattedExpiry && (
                  <p className="mt-2 text-sm font-semibold text-gray-700">
                    Expires on: {formattedExpiry}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-sm text-gray-600">
                  Free vendors can have up to 3 active services.
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-700">
                  Active services: {activeServices} / {FREE_PLAN_LIMIT}
                </p>

                <div className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-rose-500 transition-all"
                    style={{
                      width: `${Math.min(
                        (activeServices / FREE_PLAN_LIMIT) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>

                {hasReachedFreeLimit && (
                  <p className="mt-2 text-sm font-medium text-rose-600">
                    You have reached your Free Plan service limit.
                  </p>
                )}
              </>
            )}
          </div>

          <Link
            href="/vendor/dashboard/premium"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            <Crown size={17} />
            {isPremium ? "View Membership" : "Explore Premium"}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* Navigation */}
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link
            href="/vendor/dashboard"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
          >
            <LayoutDashboard size={16} />
            Overview
          </Link>

          <Link
            href="/vendor/dashboard/services"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
          >
            <BriefcaseBusiness size={16} />
            My Services
          </Link>

          <Link
            href="/vendor/dashboard/booking-requests"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-gray-600 shadow-sm"
          >
            <CalendarCheck size={16} />
            Bookings
          </Link>
        </div>
      </div>
    </div>
  );
}
