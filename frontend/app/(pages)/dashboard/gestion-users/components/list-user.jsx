"use client";
import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Link from "next/link";
import { Pagination, PaginationItemType } from "@nextui-org/pagination";
import { ChevronIcon } from "@/app/components/commons/chevron-icon";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import cn from "classnames";
import { ApiClient } from "@/client-api";
import { Tabs, Tab } from "@nextui-org/tabs";
import dayjs from "dayjs";
import { AvatarIcon } from "@/app/components/commons/avatar-icon";
import Image from "next/image";
import LinearProgress from "@mui/material/LinearProgress";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/modal";
import toast from "react-hot-toast";
import { useUserSelected } from "@/store/user-selected";
import { useSearch } from "@/store/search-bar";

export default function ListUser({ roleGet }) {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [selectedKeys, setSelectedKeys] = React.useState(null);
  const [selectedUser, setSelectedUser] = React.useState(null);
  const { searchKey } = useSearch();
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const { setUser } = useUserSelected();
  const renderItem = ({
    ref,
    key,
    value,
    isActive,
    onNext,
    onPrevious,
    setPage,
    className,
  }) => {
    if (value === PaginationItemType.NEXT) {
      return (
        <button
          key={key}
          className={cn(
            className,
            "bg-default-200/50 !min-w-[100px] h-8 !flex !flex-row ml-4 "
          )}
          onClick={onNext}
        >
          <div className="text-zinc-600 text-base font-medium font-montserrat leading-none tracking-wide">
            Suivant
          </div>
          <ChevronIcon className="rotate-180 text-zinc-600 " />
        </button>
      );
    }

    if (value === PaginationItemType.PREV) {
      return (
        <button
          key={key}
          className={cn(
            className,
            "bg-default-200/50 !min-w-[120px] h-8 !flex !flex-row mr-4 "
          )}
          onClick={onPrevious}
        >
          <ChevronIcon className=" text-zinc-600 " />
          <div className="text-zinc-600 text-base font-medium font-montserrat leading-none tracking-wide">
            Précédent
          </div>
        </button>
      );
    }

    if (value === PaginationItemType.DOTS) {
      return (
        <button key={key} className={cn(className, "!text-zinc-600")}>
          ...
        </button>
      );
    }

    // cursor is the default item
    return (
      <button
        ref={ref}
        key={key}
        className={cn(
          "font-montserrat text-sky-900 mx-2 ",
          isActive &&
            "w-[42px] h-10 bg-slate-300 border-2 flex justify-center items-center rounded-none border-slate-300"
        )}
        onClick={() => setPage(value)}
      >
        {value}
      </button>
    );
  };

  const columns = [
    {
      field: "statut",
      // headerName: "STATUT",
      flex: 0.6,
      minWidth: 170,
      sortable: false,
      hideSortIcons: false,
      disableColumnMenu: true,
      renderHeader: (row) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          STATUT
        </div>
      ),
      renderCell: (row) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            {row?.row?.isActive ? (
              <div className="w-[104px] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-green-600 text-[14px] font-semibold font-montserrat uppercase ">
                  Actif
                </div>
              </div>
            ) : (
              <div className="w-[104px] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-orange-600 text-[14px] font-semibold font-montserrat uppercase ">
                  Inactif
                </div>
              </div>
            )}
          </div>
        );
      },
    },

    {
      field: "firstName",
      headerName: "firstName",
      type: 'string',
      flex: 1.6,
      minWidth: 170,
      sortable: true,
      valueGetter: (_, params) => {
        return params?.firstName + " " + params?.lastName
      },
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: () => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          NOM & PRÉNOMS
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-sky-900 text-base font-bold font-montserrat uppercase">
              {params.row?.firstName + " " + params.row?.lastName}
            </div>
          </div>
        );
      },
    },

    {
      field: "poste",
      headerName: "POSTE",
      flex: 1.2,
      minWidth: 170,
      sortable: false,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          POSTE
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex flex-col justify-center gap-y-3 h-full items-start flex-1 ">
            {params.row.roles.map((item, key) => {
              const mappedRole = roleGet.find((role) => role.id === item);
              return (
                <div
                  key={"role" + key}
                  className="text-neutral-950 text-base font-medium font-montserrat uppercase"
                >
                  {mappedRole ? mappedRole.value : item}
                </div>
              );
            })}
          </div>
        );
      },
    },

    {
      field: "updatedAt",
      headerName: "DATE DE MISE À JOUR",
      flex: 1.3,
      minWidth: 170,
      sortable: true,
      type: 'date',
      // hideSortIcons: true,
      valueGetter: (_, params) => {
        return dayjs(params?.updatedAt).toDate()  
      },
      disableColumnMenu: true,
      renderHeader: () => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          DATE DE MISE À JOUR
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {dayjs(params?.row?.updatedAt).format("DD-MM-YYYY")}
            </div>
          </div>
        );
      },
    },

    {
      field: "action",
      headerAlign: "right",
      headerName: "",
      minWidth: 170,
      flex: 1.2,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 justify-center ">
            <div className=" flex flex-row gap-x-5 ">
              <Link
                href={"/dashboard/gestion-users/" + params.row.id}
                onClick={() => setUser(params.row)}
                className="w-12 h-12 relative"
              >
                <div className="w-12 h-12 left-0 top-0 absolute opacity-10 bg-sky-900 rounded-full" />
                <Image
                  className=" object-contain object-center "
                  src="/edit.svg"
                  alt="Search"
                  priority
                  fill={true}
                />
              </Link>

              {params?.row?.isActive ? (
                <button
                  onClick={() => {
                    setSelectedUser(params.row), onOpen();
                  }}
                  className=" px-2 rounded-md text-[12px] text-white bg-red-500  "
                >
                  Désactiver
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSelectedUser(params.row), onOpen();
                  }}
                  className=" px-2 rounded-md text-[12px] text-white bg-green-500  "
                >
                  Activer
                </button>
              )
            
              }
            </div>
          </div>
        );
      },
    },
  ];

  const {
    isFetching: isLoading,
    data: dataGetUser,
    isError,
  } = useQuery({
    queryKey: ["getUsers", page, 25, selectedKeys, searchKey],
    queryFn: async ({ queryKey }) => {
      if (searchKey && searchKey?.trim()?.length > 0) {
        return ApiClient.user.getAllUserSearch(
          queryKey[1],
          queryKey[2],
          queryKey[4]
        );
      }
      return ApiClient.user.getAllUser(queryKey[1], queryKey[2], queryKey[3]);
    },
    // onSuccess: (data) => {
    //   console.log(data.meta);
    // },
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (payload) => {
      return ApiClient.user.updateActive(payload.id, payload.value);
    },
    gcTime: 0,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getUsers"] });
      toast.success("utilisateur modifié avec succès");
      onClose();
    },
    onError: () => {
      toast.error("Une erreur est survenue");
    },
  });

  return (
    <>
      <div className=" w-full flex px-6 flex-col items-center gap-y-3 pt-8 ">
        <div className="w-[92%] justify-between items-center inline-flex">
          <Tabs
            aria-label="Options"
            variant="underlined"
            fullWidth={true}
            onSelectionChange={(key) =>
              key === "tout" ? setSelectedKeys(null) : setSelectedKeys(key)
            }
            classNames={{
              tabList:
                "gap-6 w-full relative rounded-none p-0 border-b border-divider",
              cursor: "w-full bg-primary ",
              tab: " mx-3 px-0 h-12 ",
              tabContent:
                " text-gray-400 group-data-[selected=true]:text-[#1B4176] h-full items-center flex text-base font-semibold font-montserrat uppercase",
            }}
          >
            <Tab
              key="tout"
              title={
                <div className="flex items-center font-montserrat space-x-2">
                  <AvatarIcon />
                  <span>Tout</span>
                </div>
              }
            />
            {roleGet.map((rol) => (
              <Tab
                key={rol.id}
                title={
                  <div className="flex items-center font-montserrat space-x-2">
                    <AvatarIcon />
                    <span>{rol.value}</span>
                  </div>
                }
              />
            ))}
          </Tabs>
        </div>

        <div className="w-[95%] mb-8 ">
          <DataGrid
            rows={isLoading || isError ? [] : dataGetUser?.items}
            columns={columns}
            disableColumnSelector={true}
            hideFooter={true}
            autoHeight={true}
            rowSelection={false}
            slots={{
              loadingOverlay: LinearProgress,
              // noRowsOverlay: () => CustomNoRowsOverlay(noRow),
              // noResultsOverlay:() => CustomNoRowsOverlay(noRow)
            }}
            slotProps={{ pagination: { labelRowsPerPage: "Lignes par page" } }}
            // disableSelectionOnClick
            getRowId={(row) => row.id}
            getRowHeight={() => "auto"}
            loading={isLoading}
            // hideFooter={hidePagination}
            paginationMode="server"
            // paginationModel={hidePagination ? null : paginationInformation.pagination}
            rowCount={dataGetUser?.meta?.totalItems || 0}
            pageSizeOptions={[25, 50, 100]}
            // onPaginationModelChange={(params) => paginationInformation.setPagination(params)}
            sx={[
              {
                border: 0,
                marginTop: 4,
                backgroundColor: "transparent",
                "& .MuiDataGrid-cell:focus-within, & .MuiDataGrid-columnHeader:focus-within":
                  {
                    outline: "none",
                  },
                "& .MuiDataGrid-columnHeaders": {
                  borderWidth: 0,
                  // color: "rgb(120, 144, 156)",
                  // borderBottom: 0.5,
                  // borderColor: "#EEE",
                },
                "& .MuiDataGrid-cell": {
                  // borderRight: 0.5,
                  border: "none",
                  // borderBottom: 0.5,
                  px: 1,
                  py: 1,
                  fontSize: 13,
                  minHeight: "90px !important",
                  wordBreak: "break-word",
                },
                // "& .MuiDataGrid-footerContainer": {
                //   paddingRight: 8,
                //   backgroundColor: "transparent",
                // },
                "& .MuiDataGrid-columnSeparator": {
                  display: "none",
                },
                "& .MuiDataGrid-row": {
                  backgroundColor: "white",
                  borderBottom: 18,
                  borderBottomColor: "#f1f5f9",
                },
                "& .MuiDataGrid-container--top [role=row]": {
                  backgroundColor: "transparent",
                },
              },

              {
                "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
                  // display: "none",
                  backgroundColor: "transparent !important",
                },
                "& .MuiDataGrid-virtualScroller": {
                  marginTop: "0 !important",
                },
              },
            ]}
            // onRowClick={onRowClick || null}
          />
        </div>

        <Pagination
          disableCursorAnimation
          showControls
          total={dataGetUser?.meta?.totalPages || 1}
          initialPage={page}
          className="gap-2 "
          radius="full"
          renderItem={renderItem}
          variant="light"
          onChange={(page) => setPage(page)}
        />
      </div>

      <Modal
        isOpen={isOpen}
        isDismissable={!isPending}
        hideCloseButton={isPending}
        onOpenChange={onOpenChange}
        placement="top-center"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {selectedUser.isActive ? "Désactiver l'utilisateur" : "Activer l'utilisateur"}
              </ModalHeader>
              {selectedUser.isActive ?
                <ModalBody>
                  Êtes-vous sûr de vouloir désactiver l'utilisateur
                  {" " + selectedUser?.firstName + " " + selectedUser?.lastName} ?
                  Cette action est irréversible.
                </ModalBody>
              :
                <ModalBody>
                  Êtes-vous sûr de vouloir activer l'utilisateur
                  {" " + selectedUser?.firstName + " " + selectedUser?.lastName} ?
                  Cette action est irréversible.
                </ModalBody>
              }
              <ModalFooter>
                <button
                  disabled={isPending}
                  className=" py-2 px-3 "
                  onClick={onClose}
                >
                  Annuler
                </button>
                {selectedUser.isActive ?
                  <button
                    className="bg-red-500 disabled:bg-slate-400 py-2 px-3 rounded-md font-medium text-white"
                    disabled={isPending}
                    onClick={() => mutate({id: selectedUser.id, value: !selectedUser.isActive})}
                  >
                    {isPending ? "..." : "Désactiver"}
                  </button>
                :
                  <button
                    className="bg-green-500 disabled:bg-slate-400 py-2 px-3 rounded-md font-medium text-white"
                    disabled={isPending}
                    onClick={() => mutate({id: selectedUser.id, value: !selectedUser.isActive})}
                  >
                    {isPending ? "..." : "Activer"}
                  </button>
              }

              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
