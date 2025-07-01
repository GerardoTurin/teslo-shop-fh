import { create } from "zustand";
import { persist } from "zustand/middleware";




interface State {
    address: {
        firstName: string;
        lastName: string;
        address: string;
        address2?: string;
        postalCode: string;
        city: string;
        country: string;
        phone: string;
    }

    // Metodos
    setAddress: (address: State['address']) => void;
}




export const useAddressStore = create<State>()(

    persist(
        (set, get) => ({
            address: {
                firstName: "",
                lastName: "",
                address: "",
                address2: "",
                postalCode: "",
                city: "",
                country: "",
                phone: ""
            },

            // Métodos
            setAddress: (address) => {
                //set({ address: { ...get().address, ...address } }); // Actualiza la dirección con los nuevos valores proporcionados
                set({ address }); // Actualiza la dirección con los nuevos valores proporcionados
            }
        }),
        {
            name: "address-storage", // Nombre del almacenamiento persistente
        }
    )


);