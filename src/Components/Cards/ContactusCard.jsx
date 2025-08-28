import React from "react";
import {
  FaMapMarkerAlt,
  FaBuilding,
  FaWarehouse,
  FaCity,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { GiFactory, GiModernCity } from "react-icons/gi";

export default function ContactUsCard({ icon, Office, add1, add2 }) {
  let iconLabel = "";

  // Determine label based on icon component type
  switch (icon) {
    case FaMapMarkerAlt:
      iconLabel = "Head Office";
      break;
    case FaBuilding:
      iconLabel = "Corporate Office";
      break;
    case FaWarehouse:
      iconLabel = "Warehouse";
      break;
    case GiFactory:
      iconLabel = "Factory";
      break;
    case GiModernCity:
    case FaCity:
      iconLabel = "City Branch";
      break;
    case MdLocationOn:
      iconLabel = "Location";
      break;
    default:
      iconLabel = Office; // fallback
  }

  return (
    <fieldset className="border border-[var(--var-red-col)] rounded-xl p-2">
      <legend className="text-[var(--var-red-col)] text-xl px-2 flex items-center gap-2">
        {/* Render the dynamic icon */}
        {icon && React.createElement(icon)}
        <span className="font-semibold text-base">{iconLabel}</span>
      </legend>

      <div className="flex items-start gap-2">
        <div className="rounded-xl px-2 w-full transition-shadow">
          <p className="text-gray-600 mt-1">{add1}</p>
          <p className="text-gray-600">{add2}</p>
        </div>
      </div>
    </fieldset>
  );
}
