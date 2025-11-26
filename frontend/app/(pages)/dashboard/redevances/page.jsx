"use client";

import React, { useState, useEffect, use } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Link from "next/link";
import LinearProgress from "@mui/material/LinearProgress";
import { Pagination, PaginationItemType } from "@nextui-org/pagination";
import { ChevronIcon } from "@/app/components/commons/chevron-icon";
import { useQuery } from "@tanstack/react-query";
import cn from "classnames";
import { ApiClient } from "@/client-api";
import dayjs from "dayjs";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/dropdown";
import { IoIosArrowDown } from "react-icons/io";
import { DateRangePicker } from "@nextui-org/date-picker";
import { useUserSelected } from "@/store/user-selected";
import { TiExportOutline } from "react-icons/ti";
import { useSearch } from "@/store/search-bar";
import toast from "react-hot-toast";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/modal";
import { Spinner } from "@nextui-org/spinner";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { IoIosArrowBack } from "react-icons/io";

export default function Page({
  searchParams,
}) {
  const router = useRouter();
  const {search} = use(searchParams);
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const { setApplication } = useUserSelected();
  const { searchKey } = useSearch();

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
      field: "role",
      headerName: "ID E-DEMANDE",
      flex: 0.7,
      minWidth: 170,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: () => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          ID E-DEMANDE
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params.row.application_id}
            </div>
          </div>
        );
      },
    },

    {
      field: "entreprise",
      // headerName: "STATUT",
      flex: 1,
      minWidth: 170,
      sortable: false,
      hideSortIcons: false,
      disableColumnMenu: true,
      renderHeader: (row) => (
        <div className="text-black text-[13px] uppercase font-medium font-montserrat ">
          Entreprise
        </div>
      ),
      renderCell: (row) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-sky-900 flex gap-2 items-center text-base font-bold font-montserrat uppercase">
              {row.row.nom_entreprise}
            </div>
          </div>
        );
      },
    },

    {
      field: "categorie",
      headerName: "categorie",
      flex: 1.2,
      minWidth: 170,
      sortable: true,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] uppercase font-medium font-montserrat ">
          CATégorie
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-sky-900 text-base font-bold font-montserrat uppercase">
              {params.row?.categorie}
            </div>
          </div>
        );
      },
    },

    {
      field: "demandeDate",
      headerName: "DATE",
      flex: 0.8,
      minWidth: 130,
      sortable: false,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          DATE
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {dayjs(params?.row?.createdAt).format("YYYY-MM-DD")}
            </div>
          </div>
        );
      },
    },

    {
      field: "volume",
      headerName: "Volume",
      flex: 0.6,
      minWidth: 100,
      sortable: false,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          VOLUME
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params?.row?.volume + " m3"}
            </div>
          </div>
        );
      },
    },

    {
      field: "montant",
      headerName: "Montant",
      flex: 0.6,
      minWidth: 100,
      sortable: false,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          MONTANT
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params?.row?.montant_final + " FCFA"}
            </div>
          </div>
        );
      },
    },

    {
      field: "action",
      headerAlign: "right",
      headerName: "",
      flex: 1,
      minWidth: 170,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center gap-x-3 flex-1 justify-center ">
            <Link
              href={"/dashboard/redevances/" + params.row.application_id}
              scroll={true}
              onClick={() => setApplication(params.row)}
              className="h-9 p-2.5 bg-slate-200 rounded-[7px] shadow justify-start items-start gap-2.5 inline-flex"
            >
              <div className="text-sky-900 text-[13px] font-semibold font-montserrat ">
                Voir les détails
              </div>
            </Link>

            {!search && (
              <Link
                className=" bg-slate-200 h-9 w-9 flex justify-center items-center rounded-full text-sky-900 "
                href={`/dashboard/redevances?search=${params.row.nom_entreprise}`}
              >
                <TiExportOutline size={20} />
              </Link>
            )}
          </div>
        );
      },
    },
  ];

  const [page, setPage] = useState(1);
  const [selectedKeysDep, setSelectedKeysDep] = React.useState(null);
  const [date, setDate] = React.useState({
    start: null,
    end: null,
  });

  async function fetchAllData() {
    let allData = [];
    let currentPage = 1;
    let hasMoreData = true;
    let expotedbymail = false;

    while (hasMoreData) {
      const response = await ApiClient.service.getAllRoyalties(
        currentPage,
        100,
        null,
        date
      );

      const data = response?.items; // Ajustez selon la structure de votre API

      if (response?.items) {
        if (response?.meta?.totalItems <= 3) {
          allData = allData.concat(
            data.map((item) => {
              return {
                "ID E-REDEVANCE": item.application_id,
                "DATE DU PAIEMENT": dayjs(item?.createdAt).format("YYYY-MM-DD"),
                "NOM ENTREPRISE": item.nom_entreprise,
                VOLUME: item.volume + " m3",
                MONTANT: item.amount + " fcfa",
                CATEGORIE: item.categorie,
                "NOM PROMOTEUR": item.nom_promoteur,
                "PRENOM PROMOTEUR": item.prenom_promoteur,
                EMAIL: item.Email,
                "NUMERO DE TELEPHONE": item.telephone,
                COMMUNE: item.commune,
                ARRONDISSEMENT: item.arrondissement,
                "VILLAGE/QUARTIER": item.village_quartier,
              };
            })
          );
          hasMoreData = response.meta.currentPage < response.meta.totalPages; // Si `next` est null, c’est la dernière page
          currentPage++;
        } else {
          hasMoreData = false;
          expotedbymail = true;
          // generate send to mail
          await ApiClient.service.dowloadRoyalties();
        }
      } else {
        throw new Error();
      }
    }

    return expotedbymail ? expotedbymail : allData;
  }

  const handleExport = async () => {
    try {
      onOpen();
      const data = await fetchAllData();

      // Transformez les données en une feuille de calcul
      if (Array.isArray(data)) {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
        // Créez un fichier Excel
        XLSX.writeFile(workbook, "exported_data.xlsx");
        onClose();
        toast.success("Fichier exporté avec succès", { duration: 6000 });
      } else {
        onClose();
        toast.success("Le fichier vous sera envoyé par mail dans un instant", {
          duration: 6000,
        });
      }
    } catch (error) {
      console.error("Erreur lors de l'exportation des données :", error);
      onClose();
      toast.error("Une erreur s'est produite lors de l'export", {
        duration: 6000,
      });
    }
  };

  const {
    isLoading,
    refetch,
    data: dataGetRoyalty,
    isError,
  } = useQuery({
    queryKey: ["getRoyalties", page, 25, selectedKeysDep, date, searchKey],
    queryFn: async ({ queryKey }) => {
      if (searchKey && searchKey?.trim()?.length > 0) {
        return ApiClient.service.getAllRoyaltiesSearch(
          queryKey[1],
          queryKey[2],
          queryKey[5]
        );
      }
      return ApiClient.service.getAllRoyalties(
        queryKey[1],
        queryKey[2],
        queryKey[3],
        queryKey[4]
      );
    },
    // onSuccess: (data) => {
    //   console.log(data.meta);
    // },
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });

  const {
    // isLoading: isLoadingDep,
    data: dataGetDep,
    isSuccess,
  } = useQuery({
    queryKey: ["getDep"],
    queryFn: async ({ queryKey }) => {
      return ApiClient.service.getAllDepartement();
    },
    // onSuccess: (data) => {
    //   console.log(data.meta);
    // },
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });

  const {
    // isLoading: isLoadingDep,
    data: dataGetBills,
    isSuccess: isSuccessBills,
    isLoading: isLoadingBills,
  } = useQuery({
    queryKey: ["getBills", page, 25, search],
    queryFn: async ({ queryKey }) => {
      return ApiClient.service.getRoyalityEntreprise(
        queryKey[1],
        queryKey[2],
        search
      );
    },
    // onSuccess: (data) => {
    //   console.log(data.meta);
    // },
    enabled: !!search,
    staleTime: 0,
  });

  if (search) {   
    return (
      <div className=" w-full flex-col flex ">
        <div className=" w-full flex px-6 flex-col items-center gap-y-3 pt-8 ">
          <div className=" my-6 flex flex-row items-center self-start gap-x-2 ">
            <button
              onClick={() => router.back()}
              className=" min-w-[45px] h-[45px] justify-center items-center flex bg-primary rounded-full "
            >
              <IoIosArrowBack size={20} className="text-white" />
            </button>
            <p className=" text-base flex font-montserrat text-[#0C0C0D] uppercase gap-1 font-semibold">
              <span>Entreprise </span>
              {isSuccessBills && (
                <>
                  <span>/</span>
                  <span>{dataGetBills?.items?.[0]?.nom_entreprise}</span>
                </>
              )}
            </p>
          </div>
          {/* plus de filtre */}
          <div className=" w-full flex px-6 flex-row flex-wrap items-center gap-3 mt-4 ">
            <div className="text-[#1b4176] text-base font-semibold font-montserrat ">
              TOTAL DE FACTURE:{" "}
              {!isLoadingBills ? dataGetBills?.meta?.totalItems || 0 : "..."}
            </div>
          </div>

          <div className="w-[95%] mb-8 ">
            <DataGrid
              rows={isLoadingBills || isError ? [] : dataGetBills?.items}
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
              slotProps={{
                pagination: { labelRowsPerPage: "Lignes par page" },
              }}
              // disableSelectionOnClick
              getRowId={(row) => row.id}
              getRowHeight={() => "auto"}
              loading={isLoadingBills}
              // hideFooter={hidePagination}
              paginationMode="server"
              // paginationModel={hidePagination ? null : paginationInformation.pagination}
              rowCount={dataGetBills?.meta?.totalItems || 0}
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
            total={dataGetBills?.meta?.totalPages || 1}
            initialPage={page}
            className="gap-2 "
            radius="full"
            renderItem={renderItem}
            variant="light"
            onChange={(page) => setPage(page)}
          />
        </div>
      </div>
    );
  } else {
    return (
      <div className=" w-full flex-col flex ">
        <div className=" w-full flex px-6 flex-col items-center gap-y-3 pt-8 ">
          {/* plus de filtre */}
          <div className=" w-full flex px-6 flex-row flex-wrap items-center gap-3 mt-4 ">
            <div className="text-[#1b4176] text-base font-semibold font-montserrat ">
              TOTAL :{" "}
              {!isLoading ? dataGetRoyalty?.meta?.totalItems || 0 : "..."}
            </div>

            {isSuccess && (
              <Dropdown>
                <DropdownTrigger>
                  <div className="px-3 cursor-pointer py-2.5 justify-start items-center gap-1.5 inline-flex">
                    <div className="text-[#1b4176] text-base font-semibold font-montserrat ">
                      Département :{" "}
                      {selectedKeysDep === null ? "Tout" : selectedKeysDep}
                    </div>
                    <div className="w-[18px] h-[18px] justify-center items-center flex">
                      <IoIosArrowDown className="text-[#1b4176]" />
                    </div>
                  </div>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Single selection example"
                  variant="flat"
                  disallowEmptySelection
                  selectionMode="single"
                  selectedKeys={selectedKeysDep ? selectedKeysDep : "tous"}
                  onSelectionChange={({ currentKey }) => {
                    currentKey === "tous"
                      ? setSelectedKeysDep(null)
                      : setSelectedKeysDep(currentKey);
                  }}
                >
                  <DropdownItem key="tous">Tous les départements</DropdownItem>
                  {dataGetDep?.departments.map((item) => (
                    <DropdownItem key={item}>{item}</DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            )}

            <DateRangePicker
              label="Date de demande"
              // description="Please enter your stay duration"
              className="max-w-xs"
              visibleMonths={2}
              classNames={{
                base: "",
                // input: "bg-red-500",
                inputWrapper: "bg-[#ffffff]",
                label: "text-[#1b4176] text-base font-semibold font-montserrat",
              }}
              value={date}
              onChange={setDate}
              // onChange={(value) => console.log(dayjs('2019-01-25').format('YYYY-MM-DD') )}
            />

          {(date.start || date.end || selectedKeysDep) && 
            <button
              onClick={() => {setDate({start: null, end: null}), setSelectedKeysDep(null)}}
              className="h-9 p-2.5 bg-slate-200 rounded-[7px] shadow justify-start items-start gap-2.5 inline-flex"
            >
              <div className="text-sky-900 text-[13px] font-semibold font-montserrat ">
                Réinitialiser
              </div>
            </button>
          }

            <button
              onClick={handleExport}
              className={
                "px-5 py-3 group hover:bg-[#496791] rounded-[10px] justify-center items-center gap-2 flex " +
                "bg-slate-200"
              }
            >
              <div
                className={
                  "group-hover:text-white text-start text-base font-semibold font-montserrat uppercase " +
                  "text-sky-900"
                }
              >
                Exporter en excel
              </div>
            </button>
          </div>

          <div className="w-[95%] mb-8 ">
            <DataGrid
              rows={isLoading || isError ? [] : dataGetRoyalty?.items}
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
              slotProps={{
                pagination: { labelRowsPerPage: "Lignes par page" },
              }}
              // disableSelectionOnClick
              getRowId={(row) => row.id}
              getRowHeight={() => "auto"}
              loading={isLoading}
              // hideFooter={hidePagination}
              paginationMode="server"
              // paginationModel={hidePagination ? null : paginationInformation.pagination}
              rowCount={dataGetRoyalty?.meta?.totalItems || 0}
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
            total={dataGetRoyalty?.meta?.totalPages || 1}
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
          isDismissable={false}
          hideCloseButton={true}
          onOpenChange={onOpenChange}
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalBody>
                  <Spinner className=" my-4 " />
                </ModalBody>
              </>
            )}
          </ModalContent>
        </Modal>
        <div className="w-full mt-32 px-4 text-center text-neutral-700 text-base font-medium font-montserrat ">
          Ministères de l’eau et des mines @ 2024. TOUS DROITS RÉSERVÉS.
        </div>
      </div>
    );
  }
}
