import { produce } from "immer";
import { create } from "zustand";
// import { persist } from "zustand/middleware";

type ControlLayout = {
  collapsed: boolean;
  toggled: boolean;
  setCollapsed: (payload?: boolean) => void;
  setToggled: (payload?: boolean) => void;
};

export const useControlLayout = create<ControlLayout>()(
  // persist(
  (set) => ({
    collapsed: false,
    toggled: false,
    setCollapsed: (payload) =>
      set(
        produce((state) => {
          state.collapsed = payload !== undefined ? payload : !state.collapsed;
        })
      ),
    setToggled: (payload) =>
      set(
        produce((state) => {
          state.toggled = payload !== undefined ? payload : !state.toggled;
        })
      ),
  })
  //   {
  //     name: "params-layout",
  //     //   partialize: (state) =>
  //     //     Object.fromEntries(
  //     //       Object.entries(state).filter(
  //     //         ([key]) => !["stepperOnboard"].includes(key)
  //     //       )
  //     //     ),
  //   } // Configuration du middleware persist
  // )
);
