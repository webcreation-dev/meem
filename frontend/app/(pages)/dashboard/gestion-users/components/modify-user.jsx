"use client";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/client-api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useUserSelected } from "@/store/user-selected";
import { Switch } from "@nextui-org/switch";
import Select from "react-select";

const userSchema = z.object({
  firstName: z
    .string({ required_error: "Le prénom est requis" })
    .min(1, "Le prénom est requis")
    .max(50, "Le prénom ne doit pas dépasser 50 caractères"),

  lastName: z
    .string({ required_error: "Le nom est requis" })
    .min(1, "Le nom de famille est requis")
    .max(50, "Le nom de famille ne doit pas dépasser 50 caractères"),

  // email: z
  //   .string({ required_error: "L'email est requis" })
  //   .email("L'adresse e-mail doit être valide"),

  roles: z
    .array(z.string(), { required_error: "Le rôle est requis" })
    .nonempty("Vous devez sélectionner au moins un rôle"),

  // isActive: z.boolean(),
});

export default function ModifyUser({ roles }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { user } = useUserSelected();

  // console.log(roles);
  // console.log(user.roles);

  const {
    control,
    handleSubmit,
    // setError,
    // watch,
    // reset,
    formState: { isValid, isDirty },
  } = useForm({
    defaultValues: {
      firstName: user?.firstName,
      lastName: user?.lastName,
      // email: user?.email,
      roles: user.roles,
      // isActive: user.isActive,
    },
    resolver: zodResolver(userSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      return ApiClient.user.updataUser(user.id, data);
    },
    gcTime: 0,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getUsers"] });
      toast.success("utilisateur modifié avec succès");
      router.back();
    },
    onError: () => {
      toast.error("Une erreur est survenue");
    },
  });

  const onSubmit = async (data) => {
    mutate(data);
  };

  return (
    <form className=" flex flex-1 mt-[38px] ">
      <div className="form-group w-full md:w-[50%] ">
        {user?.isDeleted && (
          <div className=" w-full min-h-[50px] flex flex-col rounded-md py-3 px-3 bg-red-600 ">
            <span className=" text-white font-montserrat font-semibold ">
              Utilisatateur supprimé
            </span>
            <span className=" font-montserrat mt-2 text-[#eeee] ">
              Vous ne pouvez pas modifier cet utilisateur
            </span>
          </div>
        )}
        <Controller
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <div className="my-6">
              <label
                htmlFor="name"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Nom
              </label>
              {error && (
                <span className="text-[12px] text-red-500 ">
                  {error.message}
                </span>
              )}
              <input
                onChange={onChange}
                value={value}
                disabled={user?.isDeleted}
                type="text"
                placeholder="Nom"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          )}
          name="lastName"
          control={control}
        />

        <Controller
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <div className="my-6">
              <label
                htmlFor="lastname"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Prenoms
              </label>
              {error && (
                <span className="text-[12px] text-red-500 ">
                  {error.message}
                </span>
              )}
              <input
                type="text"
                onChange={onChange}
                value={value}
                disabled={user?.isDeleted}
                placeholder="Prénom"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          )}
          name="firstName"
          control={control}
        />

        {/* <Controller
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <div className="my-6">
              <label
                htmlFor="email"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Email
              </label>
              {error && (
                <span className="text-[12px] text-red-500 ">
                  {error.message}
                </span>
              )}
              <input
                onChange={onChange}
                value={value}
                disabled={true}
                type="email"
                placeholder="demo@gmail.com"
                className="border-b w-full text-[#0C0C0D] bg-[#F2F4F8] outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
              />
            </div>
          )}
          name="email"
          control={control}
        /> */}

        <Controller
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <div className="my-6">
              <label
                htmlFor="ouvrage"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Role de l'utilisateur
              </label>
              {error && (
                <span className="text-[12px] text-red-500 ">
                  {error.message}
                </span>
              )}
              <Select
                isMulti
                options={roles.map((option) => {
                  return { value: option.id, label: option.value };
                })}
                value={
                  value
                    ? value?.map((val) => {
                        const role = roles.find((role) => role.id === val);
                        return { value: role.id, label: role.value };
                      })
                    : []
                }
                // value={[{ value: "SECRETARY", label: "Secrétariat" }]}
                onChange={(selected) => {
                  // console.log(selected);
                  const selectedValue = selected.map((item) => item.value);
                  onChange(selectedValue);
                }}
              />
            </div>
          )}
          name="roles"
          control={control}
        />

        {/* <Controller
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <div className="my-6">
              <label
                htmlFor="ouvrage"
                className="block mb-1 font-[500] text-[#21272A]"
              >
                Statut
              </label>
              {error && (
                <span className="text-[12px] text-red-500 ">
                  {error.message}
                </span>
              )}
              <div className=" w-full flex flex-row justify-between items-start ">
                <span>Bloqué l'utilisateur</span>
                <Switch
                  isSelected={!value}
                  onValueChange={(isSelected) => onChange(isSelected)}
                />
              </div>
            </div>
          )}
          name="isActive"
          control={control}
        /> */}

        <button
          disabled={!isDirty || isPending}
          onClick={handleSubmit(onSubmit)}
          className="bg-[#1B4176] disabled:bg-slate-700 mt-5 text-white w-[400px] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] rounded-[10px] font-montserrat text-[16px] font-semibold"
        >
          {isPending ? "Chargement" : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
