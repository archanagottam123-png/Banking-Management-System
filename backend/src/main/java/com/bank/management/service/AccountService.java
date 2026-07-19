package com.bank.management.service;

import com.bank.management.dto.TransactionRequest;
import com.bank.management.dto.TransferRequest;
import com.bank.management.model.Account;
import com.bank.management.model.Transaction;
import com.bank.management.model.User;
import com.bank.management.repository.AccountRepository;
import com.bank.management.repository.TransactionRepository;
import com.bank.management.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AccountService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public AccountService(AccountRepository accountRepository, TransactionRepository transactionRepository, UserRepository userRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    public Account getOrCreateAccount(String username) {
        User user = userRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
        return accountRepository.findByUser(user).orElseGet(() -> {
            Account account = new Account();
            account.setUser(user);
            account.setAccountNumber(java.util.UUID.randomUUID().toString().substring(0, 10).toUpperCase());
            return accountRepository.save(account);
        });
    }

    public Account deposit(String username, TransactionRequest request) {
        Account account = getOrCreateAccount(username);
        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) throw new RuntimeException("Amount must be positive");
        account.setBalance(account.getBalance().add(request.getAmount()));
        accountRepository.save(account);
        saveTransaction(account, "DEPOSIT", request.getAmount(), request.getDescription());
        return account;
    }

    public Account withdraw(String username, TransactionRequest request) {
        Account account = getOrCreateAccount(username);
        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) throw new RuntimeException("Amount must be positive");
        if (account.getBalance().compareTo(request.getAmount()) < 0) throw new RuntimeException("Insufficient balance");
        account.setBalance(account.getBalance().subtract(request.getAmount()));
        accountRepository.save(account);
        saveTransaction(account, "WITHDRAW", request.getAmount(), request.getDescription());
        return account;
    }

    public Account transfer(String username, TransferRequest request) {
        Account sender = getOrCreateAccount(username);
        Account recipient = accountRepository.findByAccountNumber(request.getRecipientAccountNumber())
                .orElseThrow(() -> new RuntimeException("Recipient account not found"));
        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) throw new RuntimeException("Amount must be positive");
        if (sender.getBalance().compareTo(request.getAmount()) < 0) throw new RuntimeException("Insufficient balance");
        sender.setBalance(sender.getBalance().subtract(request.getAmount()));
        recipient.setBalance(recipient.getBalance().add(request.getAmount()));
        accountRepository.save(sender);
        accountRepository.save(recipient);
        saveTransaction(sender, "TRANSFER_OUT", request.getAmount(), request.getDescription());
        saveTransaction(recipient, "TRANSFER_IN", request.getAmount(), request.getDescription());
        return sender;
    }

    public List<Transaction> getTransactions(String username) {
        Account account = getOrCreateAccount(username);
        return transactionRepository.findByAccountOrderByTimestampDesc(account);
    }

    public Account getAccount(String username) {
        return getOrCreateAccount(username);
    }

    private void saveTransaction(Account account, String type, BigDecimal amount, String description) {
        Transaction transaction = new Transaction();
        transaction.setAccount(account);
        transaction.setType(type);
        transaction.setAmount(amount);
        transaction.setDescription(description);
        transaction.setTimestamp(LocalDateTime.now());
        transactionRepository.save(transaction);
    }
}
