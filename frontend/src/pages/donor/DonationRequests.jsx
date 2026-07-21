// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import toast from "react-hot-toast";

// import { donationService } from "../../services/donationService";
// import { getSocket } from "../../services/socketService";
// import { requestService } from "../../services/requestService";

// import RequestCard from "../../components/request/RequestCard";
// import EmptyState from "../../components/common/EmptyState";
// import Skeleton from "../../components/common/Skeleton";

// const STATUSES = [
//   "available",
//   "requested",
//   "accepted",
//   "delivered",
//   "expired",
// ];

// export default function DonationRequests() {
//   const [groups, setGroups] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(null);

//   const load = async () => {
//     setLoading(true);

//     try {
//       const donations = await donationService.myDonations();

//       const list = Array.isArray(donations)
//         ? donations
//         : donations?.donations || [];

//       const withRequests = await Promise.all(
//         list.map(async (donation) => {
//           const response = await requestService
//             .forDonation(donation._id || donation.id)
//             .catch(() => []);

//           return {
//             donation,
//             requests: Array.isArray(response)
//               ? response
//               : response?.requests || [],
//           };
//         })
//       );

//       setGroups(
//         withRequests.filter(
//           (group) => group.requests.length > 0
//         )
//       );
//     } catch (error) {
//       toast.error("Failed to load requests");
//     } finally {
//       setLoading(false);
//     }
//   };

// useEffect(() => {
//   const socket = getSocket();

//   if (!socket) return;

//   const handleNewRequest = (data) => {
//     toast.success(
//       `${data.foundationName} requested ${data.foodName}`
//     );

//     load();
//   };

//   const handleDonationUpdated = ({
//     donationId,
//     status,
//   }) => {
//     setGroups((prev) =>
//       prev.map((group) =>
//         (group.donation._id ||
//           group.donation.id) === donationId
//           ? {
//               ...group,
//               donation: {
//                 ...group.donation,
//                 status,
//               },
//             }
//           : group
//       )
//     );
//   };

//   socket.on(
//     "new-request",
//     handleNewRequest
//   );

//   socket.on(
//     "donation-updated",
//     handleDonationUpdated
//   );

//   return () => {
//     socket.off(
//       "new-request",
//       handleNewRequest
//     );

//     socket.off(
//       "donation-updated",
//       handleDonationUpdated
//     );
//   };
// }, []);

//   const act =
//     (id, fn, message) =>
//     async () => {
//       try {
//         await fn(id);

//         toast.success(message);

//         load();
//       } catch (err) {
//         toast.error(
//           err?.response?.data?.message || "Failed"
//         );
//       }
//     };

//   const changeStatus = async (
//     donationId,
//     status
//   ) => {
//     try {
//       setUpdating(donationId);

//       await donationService.setStatus(
//         donationId,
//         status
//       );

//       toast.success(
//         `Donation marked as ${status}`
//       );

//       load();
//     } catch (err) {
//       toast.error(
//         err?.response?.data?.message ||
//           "Failed to update status"
//       );
//     } finally {
//       setUpdating(null);
//     }
//   };

//   if (loading) {
//     return (
//       <Skeleton className="h-64 rounded-2xl" />
//     );
//   }

//   if (groups.length === 0) {
//     return (
//       <EmptyState
//         title="No incoming requests"
//         description="Requests from foundations will show up here."
//       />
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {groups.map(({ donation, requests }) => (
//         <div
//           key={donation._id || donation.id}
//           className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]"
//         >
//           <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//             <div>
//               <h3 className="text-lg font-semibold">
//                 {donation.foodName}
//               </h3>

//               <div className="mt-2 flex items-center gap-2">
//                 <span className="text-sm text-[#64748B]">
//                   Status:
//                 </span>

//                 <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold capitalize text-[#2563EB] dark:bg-[#2563EB]/20">
//                   {donation.status}
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
//               <select
//                 value={donation.status}
//                 disabled={
//                   updating ===
//                   (donation._id || donation.id)
//                 }
//                 onChange={(e) =>
//                   changeStatus(
//                     donation._id || donation.id,
//                     e.target.value
//                   )
//                 }
//                 className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm capitalize outline-none focus:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A]"
//               >
//                 {STATUSES.map((status) => (
//                   <option
//                     key={status}
//                     value={status}
//                   >
//                     {status}
//                   </option>
//                 ))}
//               </select>

//               <Link
//                 to={`/donor/donations/${
//                   donation._id || donation.id
//                 }`}
//                 className="text-sm font-medium text-[#2563EB] hover:underline"
//               >
//                 View donation →
//               </Link>
//             </div>
//           </div>

//           <div className="space-y-3">
//             {requests.map((request) => (
//               <RequestCard
//                 key={request._id || request.id}
//                 request={{
//                   ...request,
//                   donation,
//                 }}
//                 actions={
//                   request.status === "pending" ||
//                   !request.status ? (
//                     <div className="flex gap-2">
//                       <button
//                         onClick={act(
//                           request._id || request.id,
//                           requestService.accept,
//                           "Request accepted"
//                         )}
//                         className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
//                       >
//                         Accept
//                       </button>

//                       <button
//                         onClick={act(
//                           request._id || request.id,
//                           requestService.reject,
//                           "Request rejected"
//                         )}
//                         className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium dark:border-[#334155]"
//                       >
//                         Reject
//                       </button>
//                     </div>
//                   ) : (
//                     <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium capitalize dark:bg-[#0F172A]">
//                       {request.status}
//                     </span>
//                   )
//                 }
//               />
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { donationService } from "../../services/donationService";
import { requestService } from "../../services/requestService";
import { getSocket } from "../../services/socketService";

import RequestCard from "../../components/request/RequestCard";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";

const STATUSES = [
  "available",
  "accepted",
  "delivered",
  "expired",
];

export default function DonationRequests() {
  const [groups, setGroups] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [updating, setUpdating] =
    useState(null);

  const [processingRequest, setProcessingRequest] =
    useState(null);

  const load = useCallback(
    async () => {
      try {
        setLoading(true);

        const donations =
          await donationService.myDonations();

        const list = Array.isArray(
          donations
        )
          ? donations
          : donations?.donations || [];

        const withRequests =
          await Promise.all(
            list.map(
              async (donation) => {
                try {
                  const response =
                    await requestService.forDonation(
                      donation._id ||
                        donation.id
                    );

                  return {
                    donation,

                    requests:
                      Array.isArray(
                        response
                      )
                        ? response
                        : response?.requests ||
                          [],
                  };
                } catch {
                  return {
                    donation,
                    requests: [],
                  };
                }
              }
            )
          );

        setGroups(
          withRequests.filter(
            (group) =>
              group.requests
                .length > 0
          )
        );
      } catch (error) {
        toast.error(
          "Failed to load requests"
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const socket = getSocket();

    if (!socket) return;

    const handleNewRequest = (
      data
    ) => {
      toast.success(
        `${data.foundationName} requested ${data.foodName}`
      );

      load();
    };

    const handleDonationUpdated =
      ({
        donationId,
        status,
      }) => {
        setGroups((prev) =>
          prev.map((group) =>
            (group.donation._id ||
              group.donation.id) ===
            donationId
              ? {
                  ...group,

                  donation: {
                    ...group.donation,
                    status,
                  },
                }
              : group
          )
        );
      };

    socket.on(
      "new-request",
      handleNewRequest
    );

    socket.on(
      "donation-updated",
      handleDonationUpdated
    );

    return () => {
      socket.off(
        "new-request",
        handleNewRequest
      );

      socket.off(
        "donation-updated",
        handleDonationUpdated
      );
    };
  }, [load]);

  const handleRequestAction =
    (
      id,
      action,
      successMessage
    ) =>
    async () => {
      try {
        setProcessingRequest(id);

        await action(id);

        toast.success(
          successMessage
        );

        await load();
      } catch (err) {
        toast.error(
          err?.response?.data
            ?.message ||
            "Operation failed"
        );
      } finally {
        setProcessingRequest(
          null
        );
      }
    };

  const changeStatus =
    async (
      donationId,
      status
    ) => {
      try {
        setUpdating(
          donationId
        );

        await donationService.setStatus(
          donationId,
          status
        );

        toast.success(
          `Donation marked as ${status}`
        );

        await load();
      } catch (err) {
        toast.error(
          err?.response?.data
            ?.message ||
            "Failed to update status"
        );
      } finally {
        setUpdating(null);
      }
    };

  if (loading) {
    return (
      <Skeleton className="h-64 rounded-2xl" />
    );
  }

  if (groups.length === 0) {
    return (
      <EmptyState
        title="No incoming requests"
        description="Requests from foundations will appear here."
      />
    );
  }

  return (
    <div className="space-y-6">
      {groups.map(
        ({
          donation,
          requests,
        }) => {
          const donationId =
            donation._id ||
            donation.id;

          return (
            <div
              key={donationId}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    {
                      donation.foodName
                    }
                  </h3>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm text-[#64748B]">
                      Status:
                    </span>

                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold capitalize text-[#2563EB] dark:bg-[#2563EB]/20">
                      {
                        donation.status
                      }
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <select
                    value={
                      donation.status
                    }
                    disabled={
                      updating ===
                      donationId
                    }
                    onChange={(
                      e
                    ) =>
                      changeStatus(
                        donationId,
                        e.target
                          .value
                      )
                    }
                    className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm capitalize outline-none focus:border-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A]"
                  >
                    {STATUSES.map(
                      (
                        status
                      ) => (
                        <option
                          key={
                            status
                          }
                          value={
                            status
                          }
                        >
                          {
                            status
                          }
                        </option>
                      )
                    )}
                  </select>

                  <Link
                    to={`/donor/donations/${donationId}`}
                    className="text-sm font-medium text-[#2563EB] hover:underline"
                  >
                    View donation →
                  </Link>
                </div>
              </div>

              <div className="space-y-3">
                {requests.map(
                  (
                    request
                  ) => {
                    const requestId =
                      request._id ||
                      request.id;

                    const pending =
                      !request.status ||
                      request.status ===
                        "pending";

                    return (
                      <RequestCard
                        key={
                          requestId
                        }
                        request={{
                          ...request,
                          donation,
                        }}
                        actions={
                          pending ? (
                            <div className="flex gap-2">
                              <button
                                disabled={
                                  processingRequest ===
                                  requestId
                                }
                                onClick={handleRequestAction(
                                  requestId,
                                  requestService.accept,
                                  "Request accepted"
                                )}
                                className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
                              >
                                Accept
                              </button>

                              <button
                                disabled={
                                  processingRequest ===
                                  requestId
                                }
                                onClick={handleRequestAction(
                                  requestId,
                                  requestService.reject,
                                  "Request rejected"
                                )}
                                className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium dark:border-[#334155] disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium capitalize dark:bg-[#0F172A]">
                              {
                                request.status
                              }
                            </span>
                          )
                        }
                      />
                    );
                  }
                )}
              </div>
            </div>
          );
        }
      )}
    </div>
  );
}