import { imageConfig } from "../../../core/image-config";
import { useEffect, useMemo } from "react";
import { useState } from "react";
import { z } from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitAssetPinataRequestModel } from "@/repository/nft/model/submit-asset-model";
import { submitAsset } from "@/repository/nft/nft-repository";
import { toast } from "sonner";

export function useLandingPage() {
    const LandingPageScheme = z.object({
        assetName: z.string().min(1, "Asset name is required"),
        assetDescription: z.string().min(1, "Asset description is required"),
        imageCID: z.string().min(1, "Image CID is required"),
    });

    const methods = useForm({
        resolver: zodResolver(LandingPageScheme),
        defaultValues: {
            assetName: "",
            imageCID: "",
            assetDescription: "",
        },
    });


    const [isSplashScreen, setIsSplashScreen] = useState<boolean>(true);
    const [isConnectedWallet, setIsConnectedWallet] = useState<boolean>(false);
    const [isLoading, setLoading] = useState(false);

    const iconImg = useMemo(() => {
        return imageConfig.icon.brandIcon;
    }, []);

    // Watch fields to keep UI in sync
    const assetName = useWatch({
        control: methods.control,
        name: "assetName",
    });

    const assetDescription = useWatch({
        control: methods.control,
        name: "assetDescription",
    });

    const assetImage = useWatch({
        control: methods.control,
        name: "imageCID",
    });

    const handleAssetNameChange = (value: string) => {
        methods.setValue("assetName", value, { shouldValidate: true });
    };

    const handleAssetImageChange = (value: string) => {
        methods.setValue("imageCID", value, { shouldValidate: true });
    };

    const handleConnectWalletStatus = (status: boolean) => {
        setIsConnectedWallet(status);
    };

    const handleAssetDescriptionChange = (value: string) => {
        methods.setValue("assetDescription", value, { shouldValidate: true });
    };


    const onSubmit = async () => {
        try {
            setLoading(true);

            const param: SubmitAssetPinataRequestModel = {
                name: methods.getValues("assetName"),
                description: methods.getValues("assetDescription"),
                imageCID: methods.getValues("imageCID"),
            }

            await submitAsset(param);

            toast.success("Asset uploaded successfully", {
                position: "top-center",
                style: {
                    width: "600px",
                    left: "50%",
                    right: "50%",
                    transform: "translate(-50%)",
                    display: "flex",
                    alignItems: "center",
                },
            });

            methods.reset(); // Clear the form state
            setLoading(false);

            const timer = setTimeout(() => {
                window.location.reload();
            }, 2000);

            return () => clearTimeout(timer);
        } catch (error) {
            setLoading(false);
            toast.error(`Get data failed: ${error}`, {
                position: "top-center",
                style: {
                    width: "600px",
                    left: "50%",
                    right: "50%",
                    transform: "translate(-50%)",
                    display: "flex",
                    alignItems: "center",
                },
            });

        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsSplashScreen(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return {
        methods,
        iconImg,
        assetName,
        assetDescription,
        assetImage,
        isSplashScreen,
        isConnectedWallet,
        isLoading,
        handleConnectWalletStatus,
        handleAssetNameChange,
        handleAssetDescriptionChange,
        handleAssetImageChange,
        onSubmit
    };
}