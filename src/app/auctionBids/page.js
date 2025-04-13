// "use client";
// import HeaderSimple from "@/components/Header/HeaderLR";
// import AuctionBids from "@/components/AuctionBids/AuctionBids";
// import { useSearchParams } from "next/navigation";

// export default function UserBids() {
//   const searchParams = useSearchParams();
//   const auctionId = searchParams.get("id");
//   return (
//     <>
//       <HeaderSimple />
//       <AuctionBids auctionId={auctionId} />
//     </>
//   );
// }

"use client";
import HeaderSimple from "@/components/Header/HeaderLR";
import AuctionBids from "@/components/AuctionBids/AuctionBids";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AuctionBidsContent() {
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("id");
  return <AuctionBids auctionId={auctionId} />;
}

export default function UserBids() {
  return (
    <>
      <HeaderSimple />
      <Suspense fallback={<div>Loading bids...</div>}>
        <AuctionBidsContent />
      </Suspense>
    </>
  );
}
