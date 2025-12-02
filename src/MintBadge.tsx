// src/MintBadge.tsx
import { useState } from 'react';
import { Transaction } from '@mysten/sui/transactions';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { PACKAGE_ID, MODULE_NAME, FUNCTION_NAME } from './constants';

export function MintBadge() {
    // Hook to send transactions
    const { mutate: signAndExecute } = useSignAndExecuteTransaction();

    // State variables to hold the form input values
    const [name, setName] = useState('');
    const [institution, setInstitution] = useState('');
    const [date, setDate] = useState('');
    const [description, setDescription] = useState('');

    const handleMint = () => {
        if (!name || !institution || !date || !description) {
            alert('Please fill in all fields!');
            return;
        }

        const tx = new Transaction();

        // We are building the transaction block to call the Move function
        // Target: PACKAGE_ID::siwes_crest::mint_badge
        // Arguments must be in the order: name, institution, completion_date, description
        tx.moveCall({
            target: `${PACKAGE_ID}::${MODULE_NAME}::${FUNCTION_NAME}`,
            arguments: [
                // tx.pure.string() converts our JavaScript string into the Move vector<u8> type
                tx.pure.string(name),
                tx.pure.string(institution),
                tx.pure.string(date), // This is the completion_date argument
                tx.pure.string(description),
            ],
        });

        // Send the transaction to the connected wallet for signing
        signAndExecute(
            { transaction: tx },
            {
                onSuccess: (result) => {
                    alert(`Success! NFT Minted. Digest: ${result.digest}`);
                    // Clear form after success
                    setName('');
                    setInstitution('');
                    setDate('');
                    setDescription('');
                },
                onError: (error) => {
                    console.error(error);
                    alert('Something went wrong. Check the browser console (F12) for details.');
                },
            },
        );
    };

    return (
        <div className="card">
            <h2>Mint Your SIWES Badge</h2>

            <div className="form-group">
                <label>Student Name:</label>
                <input
                    type="text"

                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Institution:</label>
                <input
                    type="text"

                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Completion Date:</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Description:</label>
                <textarea

                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <button className="mint-button" onClick={handleMint}>
                Mint Badge
            </button>
        </div>
    );
}