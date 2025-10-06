import { useState } from "react";

import { ActionButton } from "../../shared/actionButton/actionButton";

import { FilterBar } from "./FilterBar";

export const FilterBarWrapper = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ActionButton onClick={ () => setIsOpen((prevState) => !prevState) } label="Open Filters" />
      { isOpen && <FilterBar /> }
    </>
  );
};
